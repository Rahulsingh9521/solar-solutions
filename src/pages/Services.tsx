import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, Building2, Factory, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "residential",
      icon: Home,
      title: "Residential Solar",
      description: "Power your home with clean energy. Increase your property value and eliminate electric bills.",
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop", // modern house solar
      features: ["Rooftop Installation", "Battery Storage", "EV Charging Integration", "Smart Home Monitoring"]
    },
    {
      id: "commercial",
      icon: Building2,
      title: "Commercial Solutions",
      description: "Reduce operating costs and show your commitment to sustainability with commercial solar.",
      image: "https://images.unsplash.com/photo-1669280965383-7c3905086d99?q=80&w=2070&auto=format&fit=crop", // office building solar
      features: ["Carport Structures", "Office Building Systems", "Tax Incentives Support", "Scalable Solutions"]
    },
    {
      id: "industrial",
      icon: Factory,
      title: "Industrial & Utility",
      description: "Large-scale solar installations for factories, warehouses, and utility providers.",
      image: "https://images.unsplash.com/photo-1545208942-e483525287cc?q=80&w=1974&auto=format&fit=crop", // industrial solar farm
      features: ["Ground Mount Systems", "Peak Shaving", "Grid Integration", "Maintenance Contracts"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-12 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive solar energy solutions tailored to your specific needs.
          </p>
        </div>
      </div>

      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {services.map((service, index) => (
          <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
            {/* Image Side */}
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary">{service.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{service.description}</p>
              
              <ul className="space-y-4 pt-4">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-foreground font-medium">
                    <div className="h-2 w-2 rounded-full bg-primary mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                <Link href={`/contact?service=${service.id}`}>
                  <Button className="rounded-full px-8">
                    Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
