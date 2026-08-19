"use client";

import { FaHandHoldingHeart, FaUserCheck, FaClock } from "react-icons/fa";

export default function WhyChoose() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 w-full">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Why Choose Our Blood Platform
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm mt-3">
          Connecting voluntary blood donors with patients in emergency needs safely and seamlessly.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1: Verified Donors */}
        <div className="glass p-8 rounded-2xl border border-white/5 hover:border-red-500/30 transition duration-300 group">
          <div className="bg-red-500/10 text-red-500 p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform">
            <FaUserCheck size={28} />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">100% Verified Donors</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Every donor profile and blood group is verified to ensure authenticity, health safety, and fast communication during critical moments.
          </p>
        </div>

        {/* Card 2: 24/7 Emergency Support */}
        <div className="glass p-8 rounded-2xl border border-white/5 hover:border-rose-500/30 transition duration-300 group">
          <div className="bg-rose-500/10 text-rose-400 p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform">
            <FaClock size={28} />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">24/7 Instant Alerts</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Get instant notifications and reach nearby donors rapidly whenever an urgent blood request is created in your location.
          </p>
        </div>

        {/* Card 3: Free & Non-Profit */}
        <div className="glass p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition duration-300 group">
          <div className="bg-emerald-500/10 text-emerald-400 p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform">
            <FaHandHoldingHeart size={28} />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Completely Free & Safe</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Our network is built purely on humanity. We strictly prohibit commercialization and ensure a transparent, non-profit donation system.
          </p>
        </div>
      </div>
    </section>
  );
}