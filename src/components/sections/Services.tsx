"use client";

import {
  Sparkles,
  Zap,
  Activity,
  Wind,
  Sun,
  ShieldCheck,
  UserCheck,
  Droplets,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";

const services = [
  {
    icon: <Droplets size={24} />,
    title: "Advanced Acne Treatment",
    description: "Targeted medical solutions for persistent acne and scarring. Restore clarity to your skin.",
    image: "/images/services/acne.png",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Laser Skin Rejuvenation",
    description: "Next-gen laser therapy to improve skin texture, tone, and collagen production.",
    image: "/images/services/laser.png",
  },
  {
    icon: <Activity size={24} />,
    title: "Anti-Aging Therapy",
    description: "Advanced solutions including Botox, fillers, and firming treatments for a youthful glow.",
    image: "/images/services/antiaging.png",
  },
  {
    icon: <Wind size={24} />,
    title: "Hydrafacial Therapy",
    description: "A professional, medical-grade skin resurfacing treatment for instant radiance.",
    image: "/images/services/hydra.png",
  },
  {
    icon: <Sun size={24} />,
    title: "Pigmentation Correction",
    description: "Effective treatment plans for sun damage, melasma, and uneven skin tones.",
    image: "/images/services/antiaging.png",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Skin Allergy Treatment",
    description: "Comprehensive testing and expert care for eczema, psoriasis, and sensitive skin.",
    image: "/images/services/acne.png",
  },
  {
    icon: <UserCheck size={24} />,
    title: "Hair & Scalp Treatment",
    description: "Medical-grade solutions for hair loss and scalp health with visible results.",
    image: "/images/services/laser.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <Container>
        <SectionHeading
          title="Premium Skin Treatments"
          subtitle="Comprehensive dermatology care using the latest technology and techniques. Every treatment is tailored to your unique skin needs."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard
              key={i}
              icon={service.icon}
              title={service.title}
              description={service.description}
              image={service.image}
              index={i}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
