"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

interface ComparisonSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  caption: string;
}

function ComparisonSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  caption,
}: ComparisonSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden cursor-col-resize select-none shadow-xl"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <img
          src={afterSrc}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              width: containerRef.current
                ? `${containerRef.current.offsetWidth}px`
                : "100%",
              maxWidth: "none",
            }}
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-white shadow-lg z-10"
          style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M7 4L3 10L7 16M13 4L17 10L13 16"
                stroke="#C48A6A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/50 text-white text-xs font-semibold backdrop-blur-sm">
          Before
        </div>
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/50 text-white text-xs font-semibold backdrop-blur-sm">
          After
        </div>
      </div>
      <p className="text-center text-muted text-sm">{caption}</p>
    </div>
  );
}

export default function BeforeAfter() {
  const transformations = [
    {
      before: "/images/beforeafter/acne_before.png",
      after: "/images/beforeafter/acne_after.png",
      title: "Advanced Acne Therapy",
      progress: "8 Weeks Progress",
    },
    {
      before: "/images/beforeafter/pigment_before.png",
      after: "/images/beforeafter/pigment_after.png",
      title: "Pigmentation Correction",
      progress: "12 Weeks Progress",
    },
    {
      before: "/images/beforeafter/wrinkles_before.png",
      after: "/images/beforeafter/wrinkles_after.png",
      title: "Anti-Aging Treatment",
      progress: "Single Session Result",
    },
    {
      before: "/images/beforeafter/scars_before.png",
      after: "/images/beforeafter/scars_after.png",
      title: "Scar Reduction Therapy",
      progress: "10 Weeks Progress",
    },
  ];

  return (
    <section id="results" className="py-20 lg:py-28 bg-gradient-to-b from-background to-white overflow-hidden">
      <Container>
        <SectionHeading
          title="Real Transformations"
          subtitle="See the life-changing results of our specialized skin treatments. Drag the slider to compare before and after."
        />

        {/* Horizontal Scroll Container */}
        <div className="relative -mx-4 px-4 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing pb-8">
          <div className="flex gap-6 lg:gap-8 w-max">
            {transformations.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="w-[300px] sm:w-[400px] md:w-[450px] shrink-0"
              >
                <ComparisonSlider
                  beforeSrc={t.before}
                  afterSrc={t.after}
                  beforeAlt={`Before ${t.title}`}
                  afterAlt={`After ${t.title}`}
                  caption={`${t.title} — ${t.progress}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Scroll Indicator Tip */}
        <div className="flex justify-center mt-4 sm:hidden">
          <p className="text-xs text-muted flex items-center gap-2">
            <span>← Swipe →</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
