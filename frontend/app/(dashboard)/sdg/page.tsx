import { Target, TrendingUp, CheckCircle } from "lucide-react";

export default function SDGPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-1">SDG Impact Center</h2>
        <p className="text-muted-foreground">Track alignment with United Nations Sustainable Development Goals.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* SDG 11 */}
        <div className="bg-card/50 border border-border/50 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <h1 className="text-8xl font-black text-[#FD9D24]">11</h1>
          </div>
          <div className="relative z-10">
            <div className="h-12 w-12 rounded-lg bg-[#FD9D24]/20 flex items-center justify-center mb-6 border border-[#FD9D24]/30">
              <Target className="h-6 w-6 text-[#FD9D24]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Sustainable Cities</h3>
            <p className="text-sm text-zinc-400 mb-6 min-h-[60px]">Make cities and human settlements inclusive, safe, resilient and sustainable.</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-300">Progress</span>
                <span className="font-bold text-[#FD9D24]">78%</span>
              </div>
              <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                <div className="h-full bg-[#FD9D24]" style={{ width: '78%' }}></div>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-[#FD9D24] shrink-0 mt-0.5" /> 15% increase in campus walkability</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-[#FD9D24] shrink-0 mt-0.5" /> Improved air quality index by 8%</li>
            </ul>
          </div>
        </div>

        {/* SDG 12 */}
        <div className="bg-card/50 border border-border/50 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <h1 className="text-8xl font-black text-[#BF8B2E]">12</h1>
          </div>
          <div className="relative z-10">
            <div className="h-12 w-12 rounded-lg bg-[#BF8B2E]/20 flex items-center justify-center mb-6 border border-[#BF8B2E]/30">
              <TrendingUp className="h-6 w-6 text-[#BF8B2E]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Responsible Consumption</h3>
            <p className="text-sm text-zinc-400 mb-6 min-h-[60px]">Ensure sustainable consumption and production patterns.</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-300">Progress</span>
                <span className="font-bold text-[#BF8B2E]">64%</span>
              </div>
              <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                <div className="h-full bg-[#BF8B2E]" style={{ width: '64%' }}></div>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-[#BF8B2E] shrink-0 mt-0.5" /> Reduced single-use plastics by 40%</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-[#BF8B2E] shrink-0 mt-0.5" /> 22% increase in recycling rates</li>
            </ul>
          </div>
        </div>

        {/* SDG 13 */}
        <div className="bg-card/50 border border-border/50 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <h1 className="text-8xl font-black text-[#3F7E44]">13</h1>
          </div>
          <div className="relative z-10">
            <div className="h-12 w-12 rounded-lg bg-[#3F7E44]/20 flex items-center justify-center mb-6 border border-[#3F7E44]/30">
              <Target className="h-6 w-6 text-[#3F7E44]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Climate Action</h3>
            <p className="text-sm text-zinc-400 mb-6 min-h-[60px]">Take urgent action to combat climate change and its impacts.</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-300">Progress</span>
                <span className="font-bold text-[#3F7E44]">89%</span>
              </div>
              <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                <div className="h-full bg-[#3F7E44]" style={{ width: '89%' }}></div>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-[#3F7E44] shrink-0 mt-0.5" /> 120 tons of CO2 offset this year</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-[#3F7E44] shrink-0 mt-0.5" /> Integrated 500kW of solar power</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
