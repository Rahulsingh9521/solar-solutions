import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Gift, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ReferralSection() {
  const { toast } = useToast();
  return (
    <section className="py-24 bg-muted/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-5" style={{ 
            backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%2310B981\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
        }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Form */}
          <Card className="shadow-2xl border-none overflow-hidden">
            <CardContent className="p-8 md:p-10 bg-white">
              <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-primary mb-2">Unlimited Referrals, Open for All!</h3>
                  <p className="text-muted-foreground text-sm">Empower others to switch to solar.</p>
              </div>

              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const referrerName = formData.get("referrerName") as string;
                const referrerPhone = formData.get("referrerPhone") as string;
                const refereeName = formData.get("refereeName") as string;
                const refereePhone = formData.get("refereePhone") as string;

                if (!referrerName || !referrerPhone || !refereeName || !refereePhone) {
                    toast({
                        variant: "destructive",
                        title: "Missing Details",
                        description: "Please fill in all the details to proceed.",
                    });
                    return;
                }

                toast({
                    title: "Referral Submitted!",
                    description: "Thank you for referring. We'll get in touch with your friend shortly.",
                });
                
                // Optional: Reset form here if needed
                (e.target as HTMLFormElement).reset();
              }}>
                <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider border-b border-border pb-2">Your Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="referrerName">Name</Label>
                            <Input id="referrerName" name="referrerName" placeholder="Your Name" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="referrerPhone">Mobile No.</Label>
                            <Input id="referrerPhone" name="referrerPhone" placeholder="Your Mobile #" />
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider border-b border-border pb-2">Friend's Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="refereeName">Friend's Name</Label>
                            <Input id="refereeName" name="refereeName" placeholder="Friend's Name" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="refereePhone">Mobile No.</Label>
                            <Input id="refereePhone" name="refereePhone" placeholder="Friend's Mobile #" />
                        </div>
                    </div>

                </div>

                <div className="pt-4">
                    <Button type="submit" size="lg" className="w-full text-lg font-bold shadow-lg shadow-primary/20 h-12">
                        Refer Now
                    </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Right Column: Info */}
          <div className="space-y-8">
            <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary leading-tight">
                    Turn Connections into <span className="text-primary">Commissions</span>
                </h2>
                <p className="text-xl font-medium text-muted-foreground uppercase tracking-wide">
                    with SolarEcoTech Ambassador Program
                </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-primary/20 bg-background shadow-lg">
                <div className="bg-primary p-4 text-white text-center font-bold text-lg">
                    Bigger the Rooftop, Bigger Your Payout!
                </div>
                <div className="divide-y divide-border">
                    {[
                        { range: "2 kW", payout: "₹ 2,500" },
                        { range: "3 kW - 9 kW", payout: "₹ 7,000" },
                        { range: "10 kW and above", payout: "₹ 1,500 per kW" },
                    ].map((tier, i) => (
                        <div key={i} className="flex justify-between items-center p-6 hover:bg-muted/50 transition-colors">
                            <span className="font-medium text-secondary text-lg">{tier.range}</span>
                            <span className="font-bold text-primary text-2xl">{tier.payout}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-start gap-4">
                 <div className="rounded-full bg-accent/20 p-2 mt-1">
                    <Gift className="h-6 w-6 text-accent-foreground" />
                 </div>
                 <div>
                    <h4 className="font-bold text-secondary">Instant Rewards</h4>
                    <p className="text-muted-foreground">Payouts are processed immediately after system installation.</p>
                 </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
