import { Home as HomeIcon, Building2, Factory, CheckCircle2, Award, Shield } from "lucide-react";
import residentialImage from "@/asset/residential.png";
import commercialImage from "@/asset/commarcial.avif";
import industrialImage from "@/asset/industrial.png";
import commercialImage2 from "@/asset/commarcial_2.jpg";
import project1MWImage from "@/asset/1_MW_project.jpeg";
import commercialImage3 from "@/asset/commarcial_3.jpeg";
import residential10kwImage from "@/asset/residential_10kw.jpg";

export const siteConfig = {
  name: "SolarSolutions",
  description: "Leading the transition to sustainable energy with cutting-edge solar solutions for homes and businesses.",
  contact: {
    phone: "8595929293",
    phone2: "9718987527",
    email: "info@solarsolutionsglobal.com",
    address: {
      line1: "A-31 Krishna Marg, Surakhpur Road",
      line2: "Gopal Nagar, Najafgarh, New Delhi - 110043",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d76.82493005!3d28.52728035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d021395555555%3A0x738374d70877e841!2sNajafgarh%2C%20Delhi!5e0!3m2!1sen!2sin!4v1651523456789!5m2!1sen!2sin",
    },
    social: {
      instagram: "https://www.instagram.com/solar_solutions_ltd?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      linkedin: "https://www.linkedin.com/in/puneet-sharma-ab70a1382",
    }
  },
  gst: "07IJEPK3589R1Z5",
  bankDetails: {
    name: "Solar Solutions",
    accountNumber: "065426900000155",
    ifsc: "YESB0000654"
  },
  images: {
    hero: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    ctaBackground: "https://www.transparenttextures.com/patterns/cubes.png",
    projects: [
      {
        title: "Residential Rooftop",
        category: "Home Installation",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Commercial Office",
        category: "Office Solar Plant",
        image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800"
      },
      {
        title: "Industrial System",
        category: "Warehouse Solar",
        image: "https://images.unsplash.com/photo-1545208942-e0c81729c879?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  landingPage: {
    hero: {
      headline: "Power Your Home & Business with Smart Solar Solutions",
      subheading: "Switch to clean, cost-effective solar energy and reduce your electricity bills with trusted, end-to-end solar solutions.",
      ctaPrimary: "Get Free Quote",
      ctaSecondary: "Calculate Your Savings"
    },
    services: {
      title: "Comprehensive Solar Solutions",
      subtitle: "Our Services",
      description: "Tailored solar energy systems for every need.",
      items: [
        {
          title: "Residential Solar",
          desc: "Smart rooftop solar solutions designed for homes to reduce electricity bills and increase energy independence.",
          icon: HomeIcon,
          image: residentialImage,
          link: "/services/residential"
        },
        {
          title: "Business Solar",
          desc: "Reliable and cost-efficient solar systems that help businesses cut operational costs and improve sustainability.",
          icon: Building2,
          image: commercialImage,
          link: "/services/business"
        },
        {
          title: "Commercial / Industrial Solar",
          desc: "Customized large-scale solar solutions for factories, warehouses, and institutions with maximum ROI.",
          icon: Factory,
          image: industrialImage,
          link: "/services/commercial"
        }
      ]
    },
    features: {
      title: "Your Trusted Solar Partner",
      subtitle: "Why Choose Us",
      description: "We deliver excellence at every step of your solar journey.",
      items: [
        { title: "Government Certified", desc: "Government certified & approved solar partner ensuring compliance and quality." },
        { title: "End-to-End Service", desc: "Complete service from design to installation and maintenance." },
        { title: "High-Quality Panels", desc: "Premium panels with long-term performance warranty." },
        { title: "Fast Installation", desc: "Quick and efficient installation with transparent pricing." },
        { title: "Proven Expertise", desc: " extensive experience with residential and commercial projects." },
        { title: "After-Sales Support", desc: "Dedicated support team to ensure your system performs optimally." },
      ]
    },
    process: {
      title: "How Solar Works",
      subtitle: "Process",
      description: "Simple steps to switch to clean energy.",
      steps: [
        { step: "01", title: "Site Assessment", desc: "We evaluate your roof, energy usage, and requirements." },
        { step: "02", title: "Custom Design", desc: "Our experts design the most efficient solar solution for you." },
        { step: "03", title: "Installation", desc: "Professional installation with complete quality checks." },
        { step: "04", title: "Net Metering", desc: "Start generating your own power and saving on bills." },
      ]
    },
    roi: {
      headline: "Save up to 90% on your electricity bills",
      subheading: "Solar power helps you recover your investment within 3–5 years and enjoy free electricity for decades.",
      cta: "Calculate Your ROI"
    },
    testimonials: {
      title: "What Our Clients Say",
      subtitle: "Testimonials",
      description: "Real stories from satisfied home and business owners.",
      items: [
        {
          quote: "Switching to solar was the best decision for our home. The installation was smooth and the savings are real.",
          author: "Homeowner",
          role: "Residential Client"
        },
        {
          quote: "Solar Connect helped us significantly reduce our operational costs.",
          author: "Business Owner",
          role: "Commercial Client"
        }
      ]
    },
    certifications: {
      title: "Trusted Partners & Certifications",
      description: "Certified and trusted by government bodies, solar panel manufacturers, and utility partners to deliver reliable solar solutions.",
      items: [
        { icon: Award, label: "ISO Certified" },
        { icon: Shield, label: "Govt Approved" },
        { icon: CheckCircle2, label: "Top Rated" }
      ]
    },
    finalCta: {
      headline: "Ready to Switch to Solar?",
      subheading: "Get expert guidance and a customized solar quote for your home or business.",
      buttonText: "Get Free Quote"
    }
  },
  projectsPage: {
    title: "Our Recent Projects",
    subtitle: "Portfolio",
    description: "Explore how we've helped homeowners and businesses transform their energy future.",
    emptyState: "No projects found in this category.",
    projects: [
      {
        id: 1,
        title: "EV charging System",
        imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
        location: "Whitefield, Bangalore",
        clientType: "Residential",
        capacity: "5 kW",
        description: "A complete rooftop solar solution for a modern villa. for charging EV"
      },
      {
        id: 2,
        title: "Karnal Rice meal",
        imageUrl: commercialImage2,
        location: "Karnal, Haryana",
        clientType: "Commercial",
        capacity: "200 kW",
        description: "Large-scale installation for a manufacturing unit, powering common areas and reducing carbon footprint."
      },
      {
        id: 3,
        title: "Manufacturing Unit Power Plant",
        imageUrl: project1MWImage,
        location: "Panipat, Haryana",
        clientType: "Industrial",
        capacity: "950 kW",
        description: "High-efficiency solar panels installed for a manufacturing unit to support heavy machinery operations."
      },
      {
        id: 4,
        title: "Gupta Home Installation",
        imageUrl: residential10kwImage,
        location: "Karnal, Haryana",
        clientType: "Residential",
        capacity: "6 kW",
        description: "Installation in home ensuring 24/7 power backup."
      },
      {
        id: 5,
        title: "Panchkula Hotel",
        imageUrl: commercialImage3,
        location: "Panchkula, Haryana",
        clientType: "Commercial",
        capacity: "25 kW",
        description: "Solar energy integration for a hotel to manage power for 24/7"
      }
    ]
  }
};
