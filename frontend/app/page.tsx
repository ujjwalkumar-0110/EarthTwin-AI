"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Globe, Leaf, Zap, Droplets, Trash2, Cpu } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Globe className="h-8 w-8 text-primary" />
          <span className="font-bold text-xl tracking-tight">EarthTwin AI</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</Link>
          <Link href="#sdg" className="text-muted-foreground hover:text-primary transition-colors">SDG Impact</Link>
          <Link href="#ai" className="text-muted-foreground hover:text-primary transition-colors">AI Engine</Link>
          <Link href="/responsible-ai" className="text-muted-foreground hover:text-primary transition-colors">Responsible AI</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
            Login
          </Link>
          <Link href="/dashboard" className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,230,118,0.3)]">
            Get Started
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
          
          <div className="container px-4 md:px-6 mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              EarthTwin AI v1.0 is live
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
            >
              Build a Sustainable <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Future with AI</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto max-w-[700px] text-lg md:text-xl text-muted-foreground mb-12"
            >
              Monitor, Predict and Optimize Environmental Resources using EarthTwin AI. 
              The ultimate autonomous digital twin for campuses and smart cities.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link href="/dashboard" className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,230,118,0.3)]">
                Launch Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#demo" className="bg-secondary/10 text-secondary border border-secondary/20 px-8 py-4 rounded-full text-base font-semibold hover:bg-secondary/20 transition-all flex items-center justify-center gap-2">
                View Live Demo
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-card/50">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise Intelligence Core</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive suite of AI-powered modules to manage your digital twin ecosystem.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Energy Optimization", desc: "Predictive algorithms to reduce peak power consumption and integrate renewables." },
                { icon: Droplets, title: "Water Management", desc: "Real-time leak detection and consumption forecasting for smart campus grids." },
                { icon: Trash2, title: "Waste Reduction", desc: "AI-driven waste sorting analytics and collection route optimization." },
                { icon: BarChart3, title: "Predictive Analytics", desc: "Forecast resource needs months in advance with 95% accuracy models." },
                { icon: Cpu, title: "Digital Twin Engine", desc: "Interactive 3D visualization of your entire infrastructure." },
                { icon: Leaf, title: "ESG Reporting", desc: "Automated generation of sustainability reports complying with global standards." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background border border-border/50 p-8 rounded-2xl hover:border-primary/50 transition-colors group cursor-pointer"
                >
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-12 bg-background">
        <div className="container px-4 mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">EarthTwin AI</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2026 EarthTwin AI. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Privacy</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Terms</Link>
            <Link href="/responsible-ai" className="text-muted-foreground hover:text-primary text-sm">Ethics</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
