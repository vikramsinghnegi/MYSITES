
import { FaInstagram, FaDribbble, FaBehance, FaTwitter } from "react-icons/fa";


import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@iconify/react";


export default function NavBar({ sectionRefs }) {
  const navBar = useRef(null);
  const tl = gsap.timeline();
  gsap.registerPlugin(ScrollTrigger);

  const [menuOpen, setMenuOpen] = useState(false);
  const hoverSound = useRef(null);

  // Smooth scroll setup
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  // Navbar animation
  useEffect(() => {
    tl.to(navBar.current, {
      y: 0,
      duration: 3,
      delay: 0.5,
      ease: "power4.inOut",
    });
  }, []);

  // Scroll-trigger color change
  useEffect(() => {
    sectionRefs.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 375px",
        end: "bottom 300px",
        animation: gsap
          .timeline()
          .to(navBar.current, { color: "#DDDDD5" })
          .to(".menu-btn", { backgroundColor: "#D1D1C7", color: "#0E0E0C" }, 0)
          .to(".bg-secondary-100", { backgroundColor: "#0E0E0C" }, 0),
        toggleActions: "restart reverse restart reverse",
      });
    });
  }, [sectionRefs]);

  // Preload hover sound
  useEffect(() => {
    hoverSound.current = new Audio("/sound.mp3");
    hoverSound.current.volume = 0.3; // adjust volume here (0–1)
  }, []);

  const playHoverSound = () => {
    if (hoverSound.current) {
      // restart sound every hover
      hoverSound.current.currentTime = 0;
      hoverSound.current.play();
    }
  };

  const menuItems = ["Home", "About", "Work", "Blog", "Contact",];

  return (
    <header
      ref={navBar}
      className="   fixed top-0 z-50 flex w-full  -translate-y-full items-center  justify-between text-white  px-10 py-4"
    >
      {/* Logo */}
      <a href="#hero" aria-label="Logo">
        <span className="font-[anzo7] font-extrabold text-1xl text-white ">Vikram Singh</span>
      </a>

      {/* Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="menu-btn relative z-50 rounded-full bg-black p-3 text-white transition hover:scale-110"
      >
        <Icon icon={menuOpen ? "mdi:close" : "mdi:menu"} width={24} height={24} />
      </button>

      {/* Popup Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed right-9 top-8 z-40 rounded-2xl border-2 bg-[#0E0E0C] p-10 shadow-2xl sm:w-80"
          >
            <p className="text-sm  font-semibold tracking-widest text-gray-600 mb-4">MENU</p>
            <ul className="space-y-3 font-extrabold text-3xl text-white">
              {menuItems.map((item, i) => (
                <motion.li
                  key={i}
                  onMouseEnter={playHoverSound}
                  whileHover={{ x: 10, color: "#6B21A8" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="block"
                  >
                    {item.toUpperCase()}
                  </a>

                 
                </motion.li>
              ))}
            </ul>
           <div className="mt-4 flex items-center justify-between gap-3">
  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
    <FaInstagram className="text-xl hover:text-orange-500 transition-colors" />
  </a>
  <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">
    <FaDribbble className="text-xl hover:text-pink-400 transition-colors" />
  </a>
  <a href="https://behance.net" target="_blank" rel="noopener noreferrer">
    <FaBehance className="text-xl hover:text-blue-500 transition-colors" />
  </a>
  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
    <FaTwitter className="text-xl hover:text-blue-400 transition-colors" />
  </a>
</div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
