"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { FaHeartbeat, FaTint } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_var(--tw-gradient-stops))] from-red-900/20 via-slate-950 to-slate-950 -z-10" />
      
      {/* Soft Glow Effect */}
      <div className="absolute top-1/4 left-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-red-600/15 to-red-900/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 -z-10" />

      <div className="max-w-5xl text-center space-y-8">
        {/* Top Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/30 bg-red-500/5 text-red-400 text-xs font-semibold uppercase tracking-wider">
          <FaHeartbeat className="text-red-500" /> Save Lives Through Donation
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
          Donate Blood Today &{" "}
          <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-800 bg-clip-text text-transparent">
            Be A Hero
          </span>{" "}
          For Someone
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Your small contribution can deliver a new life. Connect with local blood banks, find urgent requirements, and join our community of life-savers. Every drop counts.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link href="/donate">
            <Button
              className="bg-gradient-to-r from-red-600 to-red-800 text-white font-bold h-14 px-10 text-md shadow-lg shadow-red-500/20 hover:shadow-red-500/40 hover:scale-105 transition-all w-full sm:w-auto"
              radius="full"
              startContent={<FaTint />}
            >
              Become a Donor
            </Button>
          </Link>
          
          <Link href="/requests">
            <Button
              variant="bordered"
              className="border-white/10 hover:bg-white/5 hover:border-white/20 text-white font-semibold h-14 px-8 text-md w-full sm:w-auto border-2"
              radius="full"
            >
              Find Blood Requests
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;