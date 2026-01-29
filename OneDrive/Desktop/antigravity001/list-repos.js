// Script to list your GitHub repositories and save to JSON
require('dotenv').config();
const fs = require('fs');

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

async function listRepos() {
    try {
        const response = await fetch('https://api.github.com/user/repos?per_page=100&sort=updated', {
            headers: {
                'Authorization': `Bearer ${GITHUB_TOKEN}`,
                'Accept': 'application/vnd.github+json',
                'X-GitHub-Api-Version': '2022-11-28'
            }
        });

        if (!response.ok) {
            const error = await response.json();
            console.error(`Error: ${response.status} - ${error.message}`);
            return;
        }

        const repos = await response.json();

        // Create a simple list
        const repoList = repos.map((repo, index) => ({
            number: index + 1,
            name: repo.full_name,
            private: repo.private,
            url: repo.html_url,
            description: repo.description || ''
        }));

        // Save to JSON file
        fs.writeFileSync('my-repos.json', JSON.stringify(repoList, null, 2));
        console.log(`SUCCESS: Found ${repos.length} repositories. Saved to my-repos.json`);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

listRepos();
