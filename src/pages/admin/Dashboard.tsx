import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CheckCircle2, FolderOpen, Zap } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Total Leads", value: "12", icon: Users, change: "+2 this week" },
    { title: "Active Projects", value: "5", icon: FolderOpen, change: "1 completing soon" },
    { title: "Testimonials", value: "8", icon: CheckCircle2, change: "Pending review: 2" },
    { title: "Avg. Savings", value: "₹6.5L", icon: Zap, change: "Projected lifetime" },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-display text-secondary">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Recent Leads</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-sm">No recent leads to convert.</p>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent>
                 <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                    <div className="h-2 w-2 rounded-full bg-green-600" />
                    All systems operational
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
