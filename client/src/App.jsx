import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import LeftSocialBar from "./components/LeftSocialBar";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ServiceDetail from "./pages/ServiceDetail";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";

function LayoutAndMotionManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Target elements on Services, About, Contact (Home has its own RevealBox)
    if (pathname === "/") return;

    const elements = document.querySelectorAll(
      "main h1, main h2, main h3, main p, main img, main form, main section > div > div"
    );

    elements.forEach((el, i) => {
      if (el.closest("header") || el.closest(".no-reveal")) return;

      el.classList.remove("arx-hidden", "arx-left", "arx-right", "arx-up", "arx-visible");

      const pattern = i % 3;
      el.classList.add("arx-hidden");
      if (pattern === 0) el.classList.add("arx-left");
      else if (pattern === 1) el.classList.add("arx-right");
      else el.classList.add("arx-up");

      el.style.transitionDelay = `${(i % 4) * 90}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("arx-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const timer = setTimeout(() => {
      elements.forEach((el) => {
        if (!el.closest("header") && !el.closest(".no-reveal")) {
          observer.observe(el);
        }
      });
    }, 120);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <style>{`
        .arx-hidden {
          opacity: 0;
          transition: opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .arx-left { transform: translateX(-50px); }
        .arx-right { transform: translateX(50px); }
        .arx-up { transform: translateY(40px); }
        .arx-visible {
          opacity: 1 !important;
          transform: translate(0, 0) !important;
        }
      `}</style>
      {/* Show Right-Side Social Buttons ONLY on Home Page */}
      {pathname === "/" && <LeftSocialBar />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen font-sans bg-[#051836] overflow-x-hidden">
        <Navbar />
        <LayoutAndMotionManager />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </BrowserRouter>
  );
}