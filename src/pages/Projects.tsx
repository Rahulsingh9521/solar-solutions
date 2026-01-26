import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Loader2, MapPin, Zap } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { siteConfig } from "@/config/site";

export default function Projects() {
  const projects = siteConfig.projectsPage.projects;
  const [filter, setFilter] = useState<string>("All");

  const filters = ["All", "Residential", "Commercial", "Industrial"];

  const filteredProjects = projects?.filter((p) => 
    filter === "All" ? true : p.clientType === filter
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar variant="light" />
      
      <div className="pt-32 pb-16 bg-muted/30">
        <SectionHeader 
          title={siteConfig.projectsPage.title}
          subtitle={siteConfig.projectsPage.subtitle}
          description={siteConfig.projectsPage.description}
        />
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mt-8 px-4">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              onClick={() => setFilter(f)}
              className="rounded-full min-w-[100px]"
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {filteredProjects?.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            {siteConfig.projectsPage.emptyState}
          </div>
        ) : (
          <div className="px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {filteredProjects?.map((project) => (
                  <CarouselItem key={project.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 h-full"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={project.imageUrl} 
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                          {project.clientType}
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-bold font-display text-secondary mb-2">{project.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                          {project.description}
                        </p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-1 text-primary" />
                            {project.location}
                          </div>
                          <div className="flex items-center text-sm font-semibold text-secondary">
                            <Zap className="h-4 w-4 mr-1 text-accent" />
                            {project.capacity}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
