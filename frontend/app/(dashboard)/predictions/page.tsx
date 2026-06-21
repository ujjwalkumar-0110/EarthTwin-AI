"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { BrainCircuit, AlertTriangle, TrendingDown } from "lucide-react";

const predictionData = [
  { month: 'Jan', actual: 4000, predicted: 4000 },
  { month: 'Feb', actual: 3000, predicted: 3000 },
  { month: 'Mar', actual: 5000, predicted: 5000 },
  { month: 'Apr', actual: 4500, predicted: 4500 },
  { month: 'May', actual: 6000, predicted: 6000 },
  { month: 'Jun', actual: null, predicted: 6200 },
  { month: 'Jul', actual: null, predicted: 6800 },
  { month: 'Aug', actual: null, predicted: 7500 },
  { month: 'Sep', actual: null, predicted: 7000 },
];

export default function PredictionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">AI Prediction Engine</h2>
          <p className="text-muted-foreground">Forecast future resource consumption and identify risks.</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-lg flex items-center gap-2 text-primary font-medium">
          <BrainCircuit className="h-5 w-5" /> Confidence Score: 94.2%
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 bg-card/50 border border-border/50 rounded-xl p-6">
          <h3 className="font-semibold text-lg mb-6">Energy Consumption Forecast (6 Months)</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictionData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0F1C', borderColor: '#1f2937' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={3} name="Actual (kWh)" />
                <Line type="monotone" dataKey="predicted" stroke="#00E676" strokeWidth={3} strokeDasharray="5 5" name="AI Predicted (kWh)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-500 mb-1">Peak Load Warning</h4>
                <p className="text-sm text-zinc-300">AI predicts a 25% surge in energy usage during August due to expected heatwaves. Pre-cooling strategies recommended.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <TrendingDown className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <h4 className="font-semibold text-emerald-500 mb-1">Optimization Opportunity</h4>
                <p className="text-sm text-zinc-300">Shifting non-critical data center workloads to off-peak hours can reduce predicted costs by $12,400 over the next quarter.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
