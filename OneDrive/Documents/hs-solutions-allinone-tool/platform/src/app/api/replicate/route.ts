
import { GoogleAIFileManager } from "@google/generative-ai/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { writeFile, unlink } from "fs/promises";
import { join } from "path";
import os from "os";


// Initialize Google AI
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || "";
const fileManager = new GoogleAIFileManager(apiKey);
const genAI = new GoogleGenerativeAI(apiKey);

// Allow up to 60 seconds for video processing
export const maxDuration = 60;

export async function POST(req: Request) {
    console.log("Replicator: Request received"); // Debug log
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return new Response(JSON.stringify({ error: "No file uploaded" }), { status: 400 });
        }

        // 1. Save file temporarily
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        // Use a temp path. configuring for Windows/Linux compatibility
        const tempPath = join(process.env.TEMP || '/tmp', `${Date.now()}-${file.name}`);
        await writeFile(tempPath, buffer);

        // 2. Upload to Google Gemini File API
        const uploadResponse = await fileManager.uploadFile(tempPath, {
            mimeType: file.type,
            displayName: file.name,
        });

        console.log(`Uploaded file ${uploadResponse.file.displayName} as: ${uploadResponse.file.uri}`);

        // 3. Wait for processing (Video takes a moment)
        let fileStat = await fileManager.getFile(uploadResponse.file.name);
        while (fileStat.state === "PROCESSING") {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            fileStat = await fileManager.getFile(uploadResponse.file.name);
        }

        if (fileStat.state === "FAILED") {
            throw new Error("Video processing failed.");
        }

        // 4. Generate Content with Gemini 1.5 Pro
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
        const result = await model.generateContent([
            {
                fileData: {
                    mimeType: uploadResponse.file.mimeType,
                    fileUri: uploadResponse.file.uri
                }
            },
            {
                text: `Analyze this video. 
                
                Task:
                1. If the video shows a User Interface (website/app), Reverse Engineer it exactly.
                2. If the video is a marketing ad or lifestyle video, Design a High-Conversion Landing Page inspired by the video's visual style, mood, and content.
                
                Output a JSON object with this EXACT structure (do not output markdown, just the JSON):
                {
                    "blueprint": {
                        "layout": "Describe the grid, spacing, and structure",
                        "colors": ["list", "of", "hex", "colors"],
                        "typography": "Describe the fonts and weights",
                        "components": ["List of identified or suggested components"]
                    },
                    "code": "Write the full React/Tailwind code to reproduce this UI. Use Lucide React for icons. Assume a Next.js environment. Be creative and make it look 'Gorgeous'."
                }`
            }
        ]);

        const responseText = result.response.text();
        console.log("Gemini Raw Response:", responseText); // Debugging log


        // Cleanup temp file
        await unlink(tempPath);



        // Robust JSON extraction
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);

        if (!jsonMatch) {
            console.error("No JSON found in response:", responseText);
            throw new Error("AI did not return a valid JSON blueprint.");
        }

        const parsedData = JSON.parse(jsonMatch[0]);

        // Simple validation
        if (!parsedData.blueprint || !parsedData.code) {
            console.error("Invalid JSON structure:", parsedData);
            throw new Error("AI response missing blueprint or code.");
        }

        return new Response(JSON.stringify(parsedData), {
            headers: { "Content-Type": "application/json" }
        });

    } catch (error: any) {
        console.error("Replicator Error:", error);
        return new Response(JSON.stringify({ error: error.message || "Failed to replicate" }), { status: 500 });
    }
}
