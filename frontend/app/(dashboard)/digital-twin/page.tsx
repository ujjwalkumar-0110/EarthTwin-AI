"use client";

import { MapPin, BatteryWarning, Droplets, Trash2, Maximize2, Filter } from "lucide-react";
import { useState } from "react";

export default function DigitalTwinPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="space-y-6 h-[calc(100vh-6rem)] flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">Digital Twin</h2>
          <p className="text-muted-foreground">Interactive 3D visualization of campus infrastructure.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-card border border-border/50 text-white px-4 py-2 rounded-lg text-sm font-medium hover:border-primary/50 transition-colors flex items-center gap-2">
            <Filter className="h-4 w-4" /> Filter Layers
          </button>
          <button className="bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors flex items-center gap-2">
            <Maximize2 className="h-4 w-4" /> Fullscreen
          </button>
        </div>
      </div>

      <div className="flex-1 bg-card/30 border border-border/50 rounded-xl relative overflow-hidden flex">
        {/* Placeholder for actual 3D Map or Mapbox */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2628&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity grayscale" />
        <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]" />
        
        {/* Map UI Overlay */}
        <div className="relative z-10 p-6 flex flex-col justify-between w-full h-full">
          {/* Controls */}
          <div className="flex justify-end">
            <div className="bg-card/80 backdrop-blur border border-border/50 rounded-lg p-2 flex flex-col gap-2">
              <button className="h-8 w-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors" onClick={() => setActiveFilter('energy')}>
                <BatteryWarning className={`h-4 w-4 ${activeFilter === 'energy' ? 'text-amber-500' : 'text-muted-foreground'}`} />
              </button>
              <button className="h-8 w-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors" onClick={() => setActiveFilter('water')}>
                <Droplets className={`h-4 w-4 ${activeFilter === 'water' ? 'text-blue-500' : 'text-muted-foreground'}`} />
              </button>
              <button className="h-8 w-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors" onClick={() => setActiveFilter('waste')}>
                <Trash2 className={`h-4 w-4 ${activeFilter === 'waste' ? 'text-emerald-500' : 'text-muted-foreground'}`} />
              </button>
            </div>
          </div>

          {/* Interactive Markers - Mocked */}
          <div className="absolute top-[30%] left-[40%] group">
            <div className="absolute inset-0 bg-amber-500/20 rounded-full animate-ping h-8 w-8 -ml-4 -mt-4"></div>
            <div className="relative h-4 w-4 bg-amber-500 rounded-full border-2 border-background shadow-[0_0_10px_rgba(245,158,11,0.5)] cursor-pointer hover:scale-150 transition-transform">
              <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-card border border-border/50 p-3 rounded-lg shadow-xl w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <p className="text-xs font-bold text-white mb-1">Engineering Block</p>
                <p className="text-xs text-amber-500 flex items-center gap-1"><BatteryWarning className="h-3 w-3" /> High Energy Usage</p>
                <div className="mt-2 text-[10px] text-muted-foreground">AI predicts peak load in 2 hours.</div>
              </div>
            </div>
          </div>

          <div className="absolute top-[60%] left-[25%] group">
            <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping h-8 w-8 -ml-4 -mt-4" style={{ animationDelay: '1s' }}></div>
            <div className="relative h-4 w-4 bg-blue-500 rounded-full border-2 border-background shadow-[0_0_10px_rgba(59,130,246,0.5)] cursor-pointer hover:scale-150 transition-transform">
               <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-card border border-border/50 p-3 rounded-lg shadow-xl w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <p className="text-xs font-bold text-white mb-1">Main Cafeteria</p>
                <p className="text-xs text-blue-500 flex items-center gap-1"><Droplets className="h-3 w-3" /> Potential Leak</p>
                <div className="mt-2 text-[10px] text-muted-foreground">Water flow 15% above normal.</div>
              </div>
            </div>
          </div>
          
          <div className="absolute top-[45%] left-[70%] group">
            <div className="relative h-4 w-4 bg-emerald-500 rounded-full border-2 border-background shadow-[0_0_10px_rgba(16,185,129,0.5)] cursor-pointer hover:scale-150 transition-transform">
               <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-card border border-border/50 p-3 rounded-lg shadow-xl w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <p className="text-xs font-bold text-white mb-1">Library Central</p>
                <p className="text-xs text-emerald-500 flex items-center gap-1"><Trash2 className="h-3 w-3" /> Waste Optimized</p>
                <div className="mt-2 text-[10px] text-muted-foreground">Recycling rate at 85%.</div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="bg-card/80 backdrop-blur border border-border/50 rounded-lg p-4 w-64 self-start">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Live Status</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                <span className="text-sm text-white">Critical Alert</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                <span className="text-sm text-white">Warning</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <span className="text-sm text-white">Optimized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
