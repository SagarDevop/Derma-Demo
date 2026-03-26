"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BadgeCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const certifications = [
  { icon: <GraduationCap size={18} />, text: "MD — Dermatology, Venereology & Leprosy" },
  { icon: <Award size={18} />, text: "Fellow, American Academy of Dermatology" },
  { icon: <BadgeCheck size={18} />, text: "Member, Indian Association of Dermatologists" },
  { icon: <Award size={18} />, text: "Advanced Laser Training — UK & Singapore" },
];

export default function DoctorProfile() {
  return (
    <section id="doctor" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/4 translate-x-1/3 pointer-events-none" />

      <Container>
        <SectionHeading
          title="Meet Your Dermatologist"
          subtitle="Trusted by thousands for expert skin care with a personalized, clinical approach."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
              <img
                src="/images/doctor_sarah.png"
                alt="Dr. Sarah Jenkins - Lead Dermatologist"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 glass-strong rounded-2xl p-5 shadow-lg animate-float"
            >
              <div className="text-center">
                <span className="text-3xl font-bold text-primary">10+</span>
                <p className="text-sm text-muted font-medium">Years of Expertise</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4">
              <BadgeCheck size={16} />
              Consultant Dermatologist
            </div>

            <h3 className="text-3xl lg:text-4xl font-bold font-[family-name:var(--font-playfair)] text-foreground mb-2">
              Dr. Sarah Jenkins
            </h3>
            <p className="text-muted font-medium mb-6">
              MD, DNB (Dermatology & Cosmetology)
            </p>

            <p className="text-muted leading-relaxed mb-6">
              With over 10 years of clinical experience, Dr. Jenkins is a pioneer
              in medical dermatology and aesthetic treatments. She has
              successfully treated over 3,000 patients and is known for her
              meticulous approach and commitment to skin health.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Having trained at premier institutions in the UK and Singapore, Dr.
              Jenkins brings world-class expertise to every procedure. Her
              philosophy is simple — everyone deserves healthy, radiant skin.
            </p>

            {/* Certifications */}
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {cert.icon}
                  </div>
                  <span className="text-foreground font-medium">{cert.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
