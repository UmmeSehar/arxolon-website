import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ScrollAndRevealManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const targets = document.querySelectorAll(
      "main h1, main h2, main h3, main p, main img, main form, main a, main button, main section > div > div"
    );

    const directions = [
      "arx-from-left",
      "arx-from-right",
      "arx-from-bottom",
      "arx-from-top",
    ];

    targets.forEach((el, index) => {
      if (el.closest("header") || el.closest(".floating-social-bar")) return;

      el.classList.remove(
        "arx-reveal",
        "arx-show",
        "arx-from-left",
        "arx-from-right",
        "arx-from-bottom",
        "arx-from-top"
      );

      const dir = directions[index % directions.length];
      el.classList.add("arx-reveal", dir);
      el.style.transitionDelay = `${(index % 5) * 90}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("arx-show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    const timer = setTimeout(() => {
      targets.forEach((el) => {
        if (!el.closest("header") && !el.closest(".floating-social-bar")) {
          observer.observe(el);
        }
      });
    }, 60);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <style>{`
      .arx-reveal {
        opacity: 0;
        transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                    transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .arx-from-left { transform: translateX(-60px); }
      .arx-from-right { transform: translateX(60px); }
      .arx-from-bottom { transform: translateY(45px); }
      .arx-from-top { transform: translateY(-40px); }
      .arx-show {
        opacity: 1 !important;
        transform: translate(0, 0) !important;
      }

      /* Right Side Compact Social Bar */
      .floating-social-bar {
        position: fixed;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 999;
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: center;
      }
      .floating-social-link {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 9999px;
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(5, 24, 54, 0.25);
        transition: transform 0.25s ease;
      }
      .floating-social-link:hover {
        transform: translateX(-3px) scale(1.08);
      }
      @media (max-width: 640px) {
        .floating-social-bar {
          right: 6px;
          gap: 6px;
        }
        .floating-social-link {
          width: 30px;
          height: 30px;
        }
        .floating-social-link svg {
          width: 14px;
          height: 14px;
        }
      }
    `}</style>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndRevealManager />
      <div className="flex flex-col min-h-screen font-sans bg-[#051836] overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BrowserRouter>
  );
}