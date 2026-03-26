"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";

const testimonials = [
  {
    name: "Priya Sharma",
    review: "I was struggling with adult acne for years, but Dr. Jenkins' treatment plan worked wonders. My skin has never looked clearer. Truly life-changing!",
    rating: 5,
    avatar: "/images/reviews/client_1.png",
  },
  {
    name: "Amit Patel",
    review: "The laser skin rejuvenation treatment surpassed my expectations. The clinic is ultra-modern and the results are visible from the first session.",
    rating: 5,
    avatar: "/images/reviews/client_2.png",
  },
  {
    name: "Sneha Reddy",
    review: "The Hydrafacial was so relaxing and my skin was glowing instantly! Perfect for prep before a big event. Highly recommend SkinGlow!",
    rating: 5,
    avatar: "/images/reviews/client_3.png",
  },
  {
    name: "Rahul Verma",
    review: "Consulted for a persistent skin allergy and the diagnosis was spot on. The prescribed routine is gentle and effective. Best skincare clinic!",
    rating: 5,
    avatar: "/images/reviews/client_4.png",
  },
  {
    name: "Meera Joshi",
    review: "My anti-aging journey has been amazing. The treatments are subtle yet effective, giving me a naturally refreshed look. Love the aesthetic here!",
    rating: 5,
    avatar: "/images/reviews/client_5.png",
  },
  {
    name: "Vikram Singh",
    review: "Excellent care for hair loss concerns. The PRP sessions are handled with great professionalism and I'm already seeing new growth. Thank you!",
    rating: 5,
    avatar: "/images/reviews/client_6.png",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-gradient-to-b from-white to-background overflow-hidden">
      <Container>
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Real outcomes for real people. Our commitment to skin health speaks through their radiance."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              name={t.name}
              review={t.review}
              rating={t.rating}
              avatar={t.avatar}
              index={i}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
