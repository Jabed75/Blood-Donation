import Hero from "@/components/Hero";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";

export default async function HomePage() {


  return (
    <div>
      <Hero/>
      <WhyChoose/>
      <Statistics/>
      <Testimonials/>
    </div>
  );
}

