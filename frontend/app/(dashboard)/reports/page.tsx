import { FileDown, FileText, Calendar } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    { name: "Monthly Sustainability Scorecard", date: "June 2026", type: "PDF", size: "2.4 MB" },
    { name: "Energy Consumption Analysis", date: "May 2026", type: "CSV", size: "1.1 MB" },
    { name: "Water Leakage Incident Report", date: "Q2 2026", type: "PDF", size: "4.8 MB" },
    { name: "Carbon Footprint Audit", date: "Annual 2025", type: "PDF", size: "12.5 MB" },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">Reports Engine</h2>
          <p className="text-muted-foreground">Automated generation of ESG and sustainability reports.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors">
          <FileText className="h-4 w-4" /> Generate Custom Report
        </button>
      </div>

      <div className="bg-card/50 border border-border/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-border/50 bg-background/50 flex justify-between items-center">
          <h3 className="font-semibold text-lg">Recent Reports</h3>
          <div className="flex gap-2">
            <button className="text-sm text-muted-foreground hover:text-white flex items-center gap-1 border border-border/50 px-3 py-1.5 rounded-md"><Calendar className="h-4 w-4"/> Filter by Date</button>
          </div>
        </div>
        <div className="divide-y divide-border/50">
          {reports.map((report, i) => (
            <div key={i} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{report.name}</h4>
                  <div className="flex gap-3 text-sm text-muted-foreground mt-1">
                    <span>{report.date}</span>
                    <span>•</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>
              <button className="h-10 w-10 rounded-full bg-background border border-border/50 flex items-center justify-center hover:bg-white/10 transition-colors text-zinc-300">
                <FileDown className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
