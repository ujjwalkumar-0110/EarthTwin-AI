import { Users, Database, Settings2, Shield } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-1">Admin Panel</h2>
        <p className="text-muted-foreground">Manage users, data sources, and AI settings.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-card/50 border border-border/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Users className="h-5 w-5 text-blue-500" />
            </div>
            <h3 className="text-xl font-semibold">User Management</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border/50">
              <div>
                <p className="font-medium text-white text-sm">Dr. Sarah Jenkins</p>
                <p className="text-xs text-muted-foreground">Campus Administrator</p>
              </div>
              <button className="text-xs text-blue-500 hover:underline">Edit Role</button>
            </div>
            <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border/50">
              <div>
                <p className="font-medium text-white text-sm">Michael Chang</p>
                <p className="text-xs text-muted-foreground">Smart City Officer</p>
              </div>
              <button className="text-xs text-blue-500 hover:underline">Edit Role</button>
            </div>
            <button className="w-full py-2 bg-blue-500/10 text-blue-500 rounded-lg text-sm font-medium hover:bg-blue-500/20 transition-colors">
              Invite New User
            </button>
          </div>
        </div>

        <div className="bg-card/50 border border-border/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Database className="h-5 w-5 text-emerald-500" />
            </div>
            <h3 className="text-xl font-semibold">Data Sources</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-300">IoT Sensor Network (HVAC)</span>
              <span className="px-2 py-1 bg-emerald-500/20 text-emerald-500 text-xs rounded-full">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-300">Smart Water Meters</span>
              <span className="px-2 py-1 bg-emerald-500/20 text-emerald-500 text-xs rounded-full">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-300">Weather API</span>
              <span className="px-2 py-1 bg-amber-500/20 text-amber-500 text-xs rounded-full">Syncing</span>
            </div>
            <button className="w-full py-2 bg-emerald-500/10 text-emerald-500 rounded-lg text-sm font-medium hover:bg-emerald-500/20 transition-colors mt-2">
              Add Integration
            </button>
          </div>
        </div>

        <div className="bg-card/50 border border-border/50 rounded-2xl p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
              <Settings2 className="h-5 w-5 text-violet-500" />
            </div>
            <h3 className="text-xl font-semibold">AI Engine Configuration</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-zinc-300 mb-1 block">Active Foundation Model</label>
                <select className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                  <option>IBM Granite (Watsonx)</option>
                  <option>GPT-4o (Fallback)</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-300 mb-1 block">RAG Document Sync Frequency</label>
                <select className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                  <option>Real-time (Stream)</option>
                  <option>Hourly</option>
                  <option>Daily</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
               <div>
                <label className="text-sm font-medium text-zinc-300 mb-1 block">Prediction Horizon</label>
                <input type="range" min="1" max="12" defaultValue="6" className="w-full accent-violet-500" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1 Month</span>
                  <span>6 Months</span>
                  <span>12 Months</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
