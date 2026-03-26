"use client";

import { Phone, AlertTriangle } from "lucide-react";
import Container from "@/components/ui/Container";

export default function EmergencyBar() {
  return (
    <section className="bg-gradient-to-r from-emergency-dark via-emergency to-emergency-dark py-5 relative overflow-hidden">
      {/* Animated Pulse Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
      
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
              <AlertTriangle size={24} />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Skin Consultation?
              </h2>
              <p className="text-white/80 text-sm sm:text-base font-medium max-w-md line-clamp-2">
                Speak with our specialist dermatologists for immediate guidance on 
                rash, allergies, or acute skin concerns.
              </p>
            </div>
          </div>
          <a
            href="tel:+911234567890"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emergency font-bold rounded-2xl hover:bg-white/90 hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-[0.98]"
          >
            <Phone size={18} />
            Call Now: +91 12345 67890
          </a>
        </div>
      </Container>
    </section>
  );
}
