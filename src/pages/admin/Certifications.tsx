import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Award, Shield, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useState } from "react";

export default function AdminCertifications() {
  const [certs] = useState(siteConfig.landingPage.certifications.items);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-secondary">Certifications & Partners</h1>
          <p className="text-muted-foreground">Manage trusted badges and partner logos.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certs.map((cert, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-bold">Certification</CardTitle>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
               <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-lg bg-muted/10 mb-4">
                  {/* We are using icons from config, which are lucide components. In a real app these might be images.
                      Since siteConfig imports them directly, we can't easily render them here dynamically from strings 
                      if we don't have the component reference map. 
                      However, for this mock, we know the structure.
                  */}
                  <Award className="h-12 w-12 text-primary mb-2" />
               </div>
               <div className="space-y-1 text-center">
                 <p className="font-semibold text-secondary">{cert.label}</p>
                 <p className="text-xs text-muted-foreground">Active badge</p>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
