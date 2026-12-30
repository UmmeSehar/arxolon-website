import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <div className="pt-20 bg-[#051836] text-white min-h-screen flex items-center justify-center text-center">
      <Seo
        title="Page Not Found | Arxolon Technologies"
        description="The page you are looking for does not exist. Explore Arxolon Technologies services — websites, social media marketing, design and video in Lahore, Pakistan."
        path="/404"
        noindex
      />
      <div className="max-w-xl mx-auto px-4 py-20">
        <img src="/favicon-192.png" alt="Arxolon Technologies" width="192" height="192" loading="eager" decoding="async" className="h-16 w-auto mx-auto mb-6 object-contain" />
        <p className="text-sky-300 font-extrabold uppercase tracking-widest text-sm mb-2">404</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Page Not Found</h1>
        <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-8">
          Sorry, this page does not exist or may have moved. Explore our services or contact Arxolon Technologies, Lahore — we are happy to help.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="px-6 py-3 rounded-full bg-sky-400 hover:bg-sky-300 text-[#051836] font-extrabold text-sm transition">
            Go to Homepage
          </Link>
          <Link to="/services" className="px-6 py-3 rounded-full border border-sky-200/50 hover:bg-white/10 font-bold text-sm transition">
            View Services
          </Link>
          <Link to="/contact" className="px-6 py-3 rounded-full border border-sky-200/50 hover:bg-white/10 font-bold text-sm transition">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
