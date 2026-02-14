import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { siteConfig } from "@/config/site";
import { ReferralSection } from "@/components/ReferralSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Solar Panels */}
        <div className="absolute inset-0 z-0">
          {/* scenic solar panels on roof */}
          <img
            src={siteConfig.images.hero}
            alt="Solar panels on a modern home"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-secondary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-3xl md:text-7xl font-bold font-display text-white leading-tight">
              {siteConfig.landingPage.hero.headline}
            </h1>
            <p className="hidden md:block text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              {siteConfig.landingPage.hero.subheading}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-10 md:pt-4">
              <Link href="/contact">
                <Button className="h-11 px-6 text-base md:h-14 md:px-8 md:text-lg rounded-full shadow-lg shadow-primary/25">
                  {siteConfig.landingPage.hero.ctaPrimary}
                  <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                </Button>
              </Link>
              <Link href="/calculator">
                <Button variant="outline" className="h-11 px-6 text-base md:h-14 md:px-8 md:text-lg rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm">
                  {siteConfig.landingPage.hero.ctaSecondary}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle={siteConfig.landingPage.services.subtitle}
            title={siteConfig.landingPage.services.title}
            description={siteConfig.landingPage.services.description}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {siteConfig.landingPage.services.items.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    style={{ objectPosition: index === 0 ? "50% 20%" : "center" }}
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="p-4 bg-primary/10 rounded-xl text-primary w-fit mb-6">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-secondary mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-grow">{service.desc}</p>
                  <Link href="/services">
                    <Button variant="outline" className="w-full">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      {/* <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle={siteConfig.landingPage.features.subtitle}
            title={siteConfig.landingPage.features.title}
            description={siteConfig.landingPage.features.description}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {siteConfig.landingPage.features.items.map((feature, i) => (
              <div key={i} className="bg-card p-8 rounded-xl border border-border hover:shadow-lg transition-all">
                <CheckCircle2 className="h-8 w-8 text-primary mb-6" />
                <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* How Solar Works */}
      {/* <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            subtitle={siteConfig.landingPage.process.subtitle}
            title={siteConfig.landingPage.process.title}
            description={siteConfig.landingPage.process.description}
          />

          <div className="mt-16 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {siteConfig.landingPage.process.steps.map((item, i) => (
                <div key={i} className="bg-card p-6 rounded-xl border border-border text-center md:text-left">
                  <span className="text-5xl font-display font-bold text-primary/10 mb-4 block">{item.step}</span>
                  <h3 className="text-xl font-bold text-secondary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Savings / ROI Highlight */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/10"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${siteConfig.images.ctaBackground})` }}></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            {siteConfig.landingPage.roi.headline}
          </h2>
          <p className="text-xl opacity-90 mb-10 leading-relaxed">
            {siteConfig.landingPage.roi.subheading}
          </p>
          <Link href="/calculator">
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold rounded-full shadow-lg">
              {siteConfig.landingPage.roi.cta}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      {/* <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Portfolio"
            title="Featured Projects"
            description="Trusted by homeowners, businesses, and industries across locations."
          />

          <div className="mt-16 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
            
            <div className="flex overflow-hidden">
              <motion.div
                className="flex gap-8 px-4"
                animate={{
                  x: ["0%", "-50%"],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 30,
                    ease: "linear",
                  },
                }}
                style={{ width: "fit-content" }}
              >
                {[...siteConfig.images.projects, ...siteConfig.images.projects].map((project, i) => (
                  <div 
                    key={i} 
                    className="group relative overflow-hidden rounded-2xl w-[400px] h-[300px] flex-shrink-0 cursor-pointer border border-border"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 p-6 w-full">
                      <span className="text-primary-foreground/80 text-xs font-medium mb-1 block uppercase tracking-wider">{project.category}</span>
                      <h3 className="text-xl font-bold text-white font-display mb-1">{project.title}</h3>
                      <p className="text-white/80 text-sm">{project.location}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/projects">
              <Button variant="outline" size="lg">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section> */}

      {/* <ReferralSection /> */}

      {/* Testimonials */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle={siteConfig.landingPage.testimonials.subtitle}
            title={siteConfig.landingPage.testimonials.title}
            description={siteConfig.landingPage.testimonials.description}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            {siteConfig.landingPage.testimonials.items.map((testimonial, i) => (
              <div key={i} className="bg-card p-10 rounded-2xl border border-border relative">
                <div className="text-secondary/20 absolute top-6 left-8">
                  <span className="text-8xl font-serif leading-none">“</span>
                </div>
                <p className="text-xl text-secondary font-medium relative z-10 pt-8 mb-6 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Partners */}
      <section className="py-16 bg-background border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center justify-center space-y-6">
            <h3 className="text-2xl font-bold text-muted-foreground">{siteConfig.landingPage.certifications.title}</h3>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              {siteConfig.landingPage.certifications.description}
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 pt-8 opacity-60">
              {siteConfig.landingPage.certifications.items.map((cert, i) => (
                <div key={i} className="flex items-center gap-2"><cert.icon className="h-8 w-8" /><span className="font-bold text-xl">{cert.label}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${siteConfig.images.ctaBackground})` }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-6">
            {siteConfig.landingPage.finalCta.headline}
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            {siteConfig.landingPage.finalCta.subheading}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-accent text-secondary hover:bg-accent/90 h-14 px-8 text-lg font-bold rounded-full">
                {siteConfig.landingPage.finalCta.buttonText}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
