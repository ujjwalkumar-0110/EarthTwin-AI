"use client";

import { 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight, 
  Zap, 
  Droplets, 
  Wind, 
  Trash2, 
  Globe 
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const energyData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 550 },
  { name: 'Thu', value: 450 },
  { name: 'Fri', value: 600 },
  { name: 'Sat', value: 350 },
  { name: 'Sun', value: 400 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Campus Overview</h2>
        <p className="text-muted-foreground">Monitor your real-time sustainability metrics.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard 
          title="Sustainability Score" 
          value="92/100" 
          icon={<Globe className="h-4 w-4 text-primary" />} 
          trend="+2.5%" 
          trendUp={true} 
        />
        <MetricCard 
          title="Electricity (kWh)" 
          value="24,500" 
          icon={<Zap className="h-4 w-4 text-amber-500" />} 
          trend="-4.2%" 
          trendUp={false} 
        />
        <MetricCard 
          title="Water Usage (L)" 
          value="142,000" 
          icon={<Droplets className="h-4 w-4 text-blue-500" />} 
          trend="+1.2%" 
          trendUp={true} 
        />
        <MetricCard 
          title="Carbon Emissions (tons)" 
          value="4.2" 
          icon={<Wind className="h-4 w-4 text-emerald-500" />} 
          trend="-8.1%" 
          trendUp={false} 
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 bg-card/50 border border-border/50 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">Energy Consumption Trend</h3>
            <div className="flex items-center gap-2 text-sm text-primary">
              <Activity className="h-4 w-4" /> Live AI Prediction Active
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E676" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00E676" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0F1C', borderColor: '#1f2937', borderRadius: '8px' }}
                  itemStyle={{ color: '#00E676' }}
                />
                <Area type="monotone" dataKey="value" stroke="#00E676" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-3 bg-card/50 border border-border/50 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-6">Resource Allocation</h3>
          <div className="space-y-6">
            <ResourceItem title="HVAC Systems" percentage={45} color="bg-blue-500" />
            <ResourceItem title="Lighting" percentage={25} color="bg-amber-500" />
            <ResourceItem title="Data Centers" percentage={20} color="bg-violet-500" />
            <ResourceItem title="Other Operations" percentage={10} color="bg-zinc-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, trend, trendUp }: { title: string, value: string, icon: React.ReactNode, trend: string, trendUp: boolean }) {
  return (
    <div className="bg-card/50 border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="h-8 w-8 rounded-lg bg-background flex items-center justify-center border border-border/50">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <div className="text-3xl font-bold text-white">{value}</div>
        <div className={`flex items-center text-sm font-medium ${trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
          {trendUp ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
          {trend}
        </div>
      </div>
    </div>
  );
}

function ResourceItem({ title, percentage, color }: { title: string, percentage: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-muted-foreground">{title}</span>
        <span className="font-bold text-white">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-background rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
