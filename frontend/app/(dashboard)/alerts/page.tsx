import { Bell, AlertCircle, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

export default function AlertsPage() {
  const alerts = [
    { id: 1, type: 'critical', title: 'High Energy Consumption', desc: 'Engineering Block HVAC drawing 40% above normal baseline.', time: '10 mins ago', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' },
    { id: 2, type: 'high', title: 'Carbon Threshold Exceeded', desc: 'Daily carbon allowance reached 95% at 2:00 PM.', time: '1 hour ago', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    { id: 3, type: 'medium', title: 'Water Leakage Risk', desc: 'Pressure drop detected in Main Cafeteria pipelines.', time: '3 hours ago', icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { id: 4, type: 'low', title: 'Waste Bin Full', desc: 'Recycling zone B requires immediate collection.', time: '5 hours ago', icon: Info, color: 'text-zinc-400', bg: 'bg-zinc-500/10', border: 'border-zinc-500/20' },
    { id: 5, type: 'resolved', title: 'Optimization Successful', desc: 'Lighting schedule adjusted for Library Central. Saving 15kWh.', time: '1 day ago', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">Smart Alerts</h2>
          <p className="text-muted-foreground">AI-generated notifications requiring your attention.</p>
        </div>
        <div className="relative">
          <Bell className="h-6 w-6 text-muted-foreground" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-background animate-pulse"></span>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`flex items-start gap-4 p-5 rounded-xl border ${alert.bg} ${alert.border} transition-colors hover:bg-card`}>
            <div className="mt-1">
              <alert.icon className={`h-6 w-6 ${alert.color}`} />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-white mb-1">{alert.title}</h4>
              <p className="text-sm text-zinc-300">{alert.desc}</p>
            </div>
            <span className="text-xs font-medium text-muted-foreground">{alert.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
