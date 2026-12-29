import React, { useEffect, useState, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LeftSocialBar from "./components/LeftSocialBar";
import Home from "./pages/Home";

// Code-split: Home stays eager for LCP; every other page and the
// (large) Chatbot load as separate chunks only when needed.
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Chatbot = lazy(() => import("./components/Chatbot"));

// Mount the chatbot after the browser goes idle (max ~2s) so its
// chunk never competes with first paint / LCP.
function DeferredChatbot() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idleId;
    let timerId;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
    } else {
      timerId = setTimeout(() => setReady(true), 1200);
    }
    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);
  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Chatbot />
    </Suspense>
  );
}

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
          <Suspense
            fallback={
              <div className="min-h-[70vh] bg-[#051836]" role="status" aria-label="Loading page" />
            }
          >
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
          </Suspense>
        </main>
        <Footer />
        <DeferredChatbot />
      </div>
    </BrowserRouter>
  );
}