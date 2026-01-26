import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, MoreVertical, Star, Check, X, Quote } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { siteConfig } from "@/config/site";

export default function AdminTestimonials() {
  // Simulating status
  const testimonials = siteConfig.landingPage.testimonials.items.map((t, i) => ({
    ...t,
    id: i,
    status: i === 0 ? "Approved" : "Pending"
  }));
  
  const [items, setItems] = useState(testimonials);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-secondary">Testimonials</h1>
          <p className="text-muted-foreground">Manage client reviews and feedback.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Testimonial
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {item.author[0]}
                </div>
                <div>
                    <CardTitle className="text-base font-bold">{item.author}</CardTitle>
                    <CardDescription className="text-xs">{item.role}</CardDescription>
                </div>
              </div>
              <Badge variant={item.status === "Approved" ? "default" : "secondary"}>
                {item.status}
              </Badge>
            </CardHeader>
            <CardContent className="pt-4 flex-1">
               <Quote className="h-6 w-6 text-muted-foreground/20 mb-2" />
               <p className="text-sm text-muted-foreground italic mb-6">"{item.quote}"</p>
               
               <div className="flex items-center gap-2 mt-auto pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1 text-green-600 hover:text-green-700 hover:bg-green-50">
                    <Check className="mr-2 h-3 w-3" /> Approve
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-destructive hover:text-destructive hover:bg-destructive/10">
                    <X className="mr-2 h-3 w-3" /> Reject
                  </Button>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
