import Link from "next/link";
import { FaHeartbeat, FaFacebook, FaTwitter, FaInstagram, FaGithub, FaTint } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/80 pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-red-600 to-red-800 p-2 rounded-lg text-white">
              <FaHeartbeat className="text-lg" />
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-red-500 bg-clip-text text-transparent capitalize">
              Blood Donation
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            A lifesaving platform connecting voluntary blood donors with patients in urgent need. Together, every drop helps save a life.
          </p>
          <div className="flex gap-4 text-slate-400">
            <a href="#" className="hover:text-red-500 transition-colors"><FaFacebook size={18} /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><FaTwitter size={18} /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><FaInstagram size={18} /></a>
            <a href="#" className="hover:text-red-500 transition-colors"><FaGithub size={18} /></a>
          </div>
        </div>

        {/* Quick Search / Donors */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Find Donors</h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><Link href="/donors?group=A%2B" className="hover:text-white transition-colors">A+ Positive Donors</Link></li>
            <li><Link href="/donors?group=B%2B" className="hover:text-white transition-colors">B+ Positive Donors</Link></li>
            <li><Link href="/donors?group=O%2B" className="hover:text-white transition-colors">O+ Positive Donors</Link></li>
            <li><Link href="/donors?group=AB%2B" className="hover:text-white transition-colors">AB+ Positive Donors</Link></li>
            <li><Link href="/donors" className="hover:text-white transition-colors text-red-400 font-medium">View All Groups →</Link></li>
          </ul>
        </div>

        {/* Get Involved */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Get Involved</h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><Link href="/register?role=donor" className="hover:text-white transition-colors">Become a Donor</Link></li>
            <li><Link href="/requests/create" className="hover:text-white transition-colors">Post Blood Request</Link></li>
            <li><Link href="/campaigns" className="hover:text-white transition-colors">Blood Donation Camps</Link></li>
            <li><Link href="/volunteers" className="hover:text-white transition-colors">Join as Volunteer</Link></li>
          </ul>
        </div>

        {/* Support & Legal */}
        <div>
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support & Legal</h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Emergency Support</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-12 pt-8 text-center text-slate-500 text-xs">
        <p>&copy; {new Date().getFullYear()} Blood Donation Network. All rights reserved.</p>
      </div>
    </footer>
  );
}