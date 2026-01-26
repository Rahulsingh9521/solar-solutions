import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Users, Award, History, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 bg-secondary text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">About SolarEcoTech</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Driven by a mission to accelerate the world's transition to sustainable energy.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader 
                align="left"
                subtitle="Our Story"
                title="Pioneering Solar Since 2010"
                className="mb-6"
              />
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded by a group of engineers and environmentalists, SolarEcoTech started with a simple belief: that clean energy should be accessible, affordable, and reliable for everyone.
                </p>
                <p>
                  Over the past decade, we have grown from a small local installer to a regional leader in solar technology. We've helped thousands of families and businesses take control of their energy production, collectively offsetting millions of tons of carbon emissions.
                </p>
                <p>
                  We are not just a solar company; we are your partners in building a sustainable future. Our commitment to quality and customer satisfaction is unwavering, backed by our industry-leading warranties and support.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-2xl transform rotate-3"></div>
              <img 
                src="https://pixabay.com/get/g826f9f364b43be3d6084f8412858c943af306492789005fcb72e61b6a5d5295c7bc7d78453ee59b0b39244969a505d79c0273d1c8e2f4e7ed6eb9c279401dfd1_1280.jpg" 
                alt="Solar technicians working"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            subtitle="Our Values"
            title="What Drives Us"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              { icon: Award, title: "Excellence", text: "We never compromise on quality. Only the best technology and installation standards." },
              { icon: Users, title: "Customer First", text: "Your satisfaction is our metric for success. We're with you every step of the way." },
              { icon: History, title: "Long-Term", text: "We build systems designed to last decades, ensuring your investment pays off." },
              { icon: Heart, title: "Sustainability", text: "Every panel we install is a step towards a cleaner, healthier planet." }
            ].map((value, i) => (
              <div key={i} className="bg-card p-8 rounded-xl border border-border text-center hover:shadow-lg transition-shadow">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
