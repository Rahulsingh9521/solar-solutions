import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// import { insertInquirySchema } from "@/shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useLocation } from "wouter";
import { siteConfig } from "@/config/site";
import { useToast } from "@/hooks/use-toast";



interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  type: string;
}

export default function Contact() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const defaultService = searchParams.get("service") || "contact";

  const { mutate: createInquiry, isPending } = useCreateInquiry();
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
      type: defaultService,
    }
  });

  const onSubmit = (data: ContactFormData) => {
    createInquiry(data, {
      onSuccess: () => {
        toast({ title: "Message Sent", description: "We will get back to you soon." });
        form.reset();
      },
      onError: (error: any) => {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message || "Failed to send message.",
        });
      }
    });
  };

  const onError = (errors: any) => {
    console.error("Form validation errors:", errors);
    toast({
      variant: "destructive",
      title: "Validation Error",
      description: "Please check the form for errors and try again.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-12 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">Get in Touch</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions? Ready to start your solar journey? We're here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold font-display text-secondary mb-6">Contact Information</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Phone, title: "Phone", content: siteConfig.contact.phone },
                  { icon: Mail, title: "Email", content: siteConfig.contact.email },
                  { icon: MapPin, title: "Office", content: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}` },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary">{item.title}</h3>
                      <p className="text-muted-foreground">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-64 bg-muted rounded-2xl overflow-hidden border border-border">
              <iframe 
                src={siteConfig.contact.address.mapEmbedUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-card p-8 md:p-10 rounded-2xl shadow-lg border border-border">
            <h2 className="text-2xl font-bold text-secondary mb-6">Send us a Message</h2>
            <form onSubmit={form.handleSubmit(onSubmit, onError)} className="space-y-6">
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  {...form.register("name", { required: "Name is required" })} 
                />
                {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    {...form.register("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })} 
                  />
                  {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="(555) 123-4567" 
                    {...form.register("phone", { required: "Phone number is required" })} 
                  />
                  {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Inquiry Type</Label>
                <Controller
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="contact">General Inquiry</SelectItem>
                        <SelectItem value="quote">Request a Quote</SelectItem>
                        <SelectItem value="residential">Residential Solar</SelectItem>
                        <SelectItem value="commercial">Commercial Solar</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  className="min-h-[120px]" 
                  {...form.register("message")}
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
              >
                Send Message
              </Button>
            </form>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}
