import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, LayoutTemplate, Briefcase, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center p-4 sm:p-6 gap-4 font-body">

      {/* Minimal Header */}
      <header className="w-full max-w-7xl flex items-center justify-between py-6 px-4 animate-fade-in">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
            <span className="text-accent font-bold text-xl">HS</span>
          </div>
          <span className="text-foreground font-semibold text-lg tracking-tight hidden sm:inline-block">Solutions</span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="/strategy/offer-builder" className="hover:text-accent transition-colors">Strategy</Link>
            <Link href="/content/blog-creator" className="hover:text-accent transition-colors">Content</Link>
            <Link href="/web-studio/replicator" className="hover:text-accent transition-colors">Studio</Link>
          </nav>
          <button className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-white/5">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      {/* Responsive Hero Section */}
      <section className="w-full max-w-7xl px-4 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center py-8 lg:py-20 overflow-hidden">
        {/* Information Section */}
        <div className="flex flex-col gap-8 animate-slide-up order-2 lg:order-1 text-center lg:text-left">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0">
              <Zap className="w-3 h-3" /> System v1.0.0 Live
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] text-white">
              All-In-One <br className="hidden lg:block" />
              <span className="text-accent italic font-serif">Marketing</span> Suite
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto lg:mx-0">
              Your Marketing Command Center for high-performance automation and elite web building.
            </p>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            Craft $100M offers, generate magazine-quality content, and replicate high-end designs. Built for those who refuse to settle for mediocre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
            <Button className="h-14 px-10 text-lg bg-accent text-black font-bold hover:bg-accent/90 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:scale-105 active:scale-95">
              Get Started Now
            </Button>
            <Button variant="outline" className="h-14 px-10 text-lg border-white/10 hover:bg-white/5 backdrop-blur-sm transition-all">
              Explore Systems
            </Button>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="relative animate-fade-in order-1 lg:order-2">
          {/* Glow Decorative Elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)] border border-white/10 group">
            <img
              src="/images/hero.png"
              alt="Marketing Command Center"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />

            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center justify-between animate-float">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-white font-bold">AI Optimized</p>
                  <p className="text-xs text-gray-400">Strategy & Content Core</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-accent" />
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <main className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-7xl animate-slide-up mt-8">

        {/* Module 1: Marketing Strategy */}
        <Link href="/strategy" className="block outline-none">
          <Card className="hover:border-accent/50 cursor-pointer group overflow-hidden relative min-h-[400px] h-full flex flex-col justify-end transition-all">
            <div className="absolute inset-0 z-0">
              <img
                src="/images/strategy.png"
                alt="Strategy Dashboard"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            <CardHeader className="relative z-10 p-6">
              <div className="p-3 w-fit rounded-lg bg-blue-500/20 text-blue-400 mb-2 backdrop-blur-md">
                <Briefcase className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">Strategy Engine</CardTitle>
              <CardDescription className="text-gray-300">$100M Offers & Campaigns</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 p-6 pt-0">
              <p className="text-sm text-gray-400 mb-4">
                Craft irresistible offers, manage lead generation workflows, and automate client reporting.
              </p>
              <div className="flex gap-2 text-xs text-blue-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                <span>#Offers</span> <span>#Funnels</span> <span>#Reporting</span>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Module 2: Content Creation */}
        <Link href="/content" className="block outline-none">
          <Card className="hover:border-accent/50 cursor-pointer group overflow-hidden relative min-h-[400px] h-full flex flex-col justify-end transition-all">
            <div className="absolute inset-0 z-0">
              <img
                src="/images/content.png"
                alt="Content Creator"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            <CardHeader className="relative z-10 p-6">
              <div className="p-3 w-fit rounded-lg bg-purple-500/20 text-purple-400 mb-2 backdrop-blur-md">
                <Brain className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">Content Core</CardTitle>
              <CardDescription className="text-gray-300">Blogs, Prompts & Newsletters</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 p-6 pt-0">
              <p className="text-sm text-gray-400 mb-4">
                Generate magazine-style blogs and expert prompt engineering using the C.R.A.F.T. framework.
              </p>
              <div className="flex gap-2 text-xs text-purple-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                <span>#Blogging</span> <span>#Prompts</span> <span>#Creative</span>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Module 3: Web Builder */}
        <Link href="/web-studio" className="block outline-none">
          <Card className="hover:border-accent/50 cursor-pointer group overflow-hidden relative min-h-[400px] h-full flex flex-col justify-end transition-all">
            <div className="absolute inset-0 z-0">
              <img
                src="/images/webstudio.png"
                alt="Web Studio"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>
            <CardHeader className="relative z-10 p-6">
              <div className="p-3 w-fit rounded-lg bg-pink-500/20 text-pink-400 mb-2 backdrop-blur-md">
                <LayoutTemplate className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">Web Studio</CardTitle>
              <CardDescription className="text-gray-300">Replicator & Gorgeous UI</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 p-6 pt-0">
              <p className="text-sm text-gray-400 mb-4">
                Replicate designs from video and build stunning interfaces with our premium design system.
              </p>
              <div className="flex gap-2 text-xs text-pink-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                <span>#Replication</span> <span>#Design</span> <span>#UI</span>
              </div>
            </CardContent>
          </Card>
        </Link>

      </main>

      <footer className="text-sm text-center text-muted-foreground">
        <p>Ready to build. System v1.0.0</p>
      </footer>
    </div>
  );
}
