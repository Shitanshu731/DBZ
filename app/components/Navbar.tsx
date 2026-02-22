"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Flame, Menu, X, Zap, Star, Sparkles } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Smooth scroll progress tracking
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ["home", "heroes", "villains", "powers", "about"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Heroes", icon: Star, color: "from-orange-500 to-yellow-500" },
    { name: "Villains", icon: Flame, color: "from-red-500 to-purple-500" },
    { name: "Powers", icon: Zap, color: "from-yellow-500 to-orange-500" },
    { name: "About", icon: Sparkles, color: "from-blue-500 to-purple-500" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/95 backdrop-blur-xl shadow-2xl border-b border-orange-500/20"
            : "bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo with enhanced animation */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => scrollToSection("home")}
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse",
                  },
                }}
                className="relative"
              >
                <Flame className="w-10 h-10 text-orange-500 drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]" />
                <motion.div
                  className="absolute inset-0 blur-xl bg-orange-500/50 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              <div className="flex flex-col">
                {/* Animated letter-by-letter appearance */}
                <div className="flex overflow-hidden">
                  {"DRAGON BALL".split("").map((letter, index) => (
                    <motion.span
                      key={index}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: index * 0.05,
                        type: "spring",
                        stiffness: 200,
                      }}
                      whileHover={{
                        y: -5,
                        color: "#fbbf24",
                        transition: { duration: 0.2 },
                      }}
                      className="text-2xl font-black bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 bg-clip-text text-transparent cursor-default"
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                  ))}
                </div>

                {/* Subtitle with typing effect */}
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="text-xs text-gray-400 tracking-widest overflow-hidden whitespace-nowrap"
                >
                  LEGENDARY WARRIORS
                </motion.span>
              </div>
            </motion.div>

            {/* Desktop Menu with enhanced text animations */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive =
                  activeSection === item.name.toLowerCase() ||
                  (activeSection === "home" && index === 0);
                const isHovered = hoveredItem === item.name;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="relative"
                    onMouseEnter={() => setHoveredItem(item.name)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <motion.button
                      onClick={() => scrollToSection(item.name.toLowerCase())}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 overflow-hidden group ${
                        isActive
                          ? "text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {/* Background gradient on hover/active */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                        initial={false}
                        animate={{
                          opacity: isActive ? 0.2 : 0,
                        }}
                      />

                      {/* Animated border */}
                      {isActive && (
                        <motion.div
                          layoutId="activeSection"
                          className={`absolute inset-0 border-2 rounded-full bg-gradient-to-r ${item.color} opacity-30`}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}

                      {/* Content with text animation */}
                      <span className="relative z-10 flex items-center gap-2">
                        <Icon
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isHovered ? "rotate-12 scale-110" : ""
                          }`}
                        />

                        {/* Animated text letters */}
                        <span className="flex">
                          {item.name.split("").map((letter, i) => (
                            <motion.span
                              key={i}
                              animate={
                                isHovered
                                  ? {
                                      y: [0, -3, 0],
                                      color: isActive
                                        ? "#ffffff"
                                        : ["#9ca3af", "#fbbf24", "#9ca3af"],
                                    }
                                  : {}
                              }
                              transition={{
                                delay: i * 0.05,
                                duration: 0.5,
                                repeat: isHovered ? Infinity : 0,
                                repeatDelay: 0.5,
                              }}
                              className="inline-block"
                            >
                              {letter}
                            </motion.span>
                          ))}
                        </span>
                      </span>

                      {/* Glow effect */}
                      {(isHovered || isActive) && (
                        <motion.div
                          className={`absolute inset-0 blur-xl bg-gradient-to-r ${item.color} opacity-20 -z-10`}
                          animate={{
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                      )}
                    </motion.button>

                    {/* Floating particles on hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <>
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              className={`absolute w-1 h-1 rounded-full bg-gradient-to-r ${item.color}`}
                              initial={{
                                x: 0,
                                y: 0,
                                opacity: 0,
                              }}
                              animate={{
                                x: (Math.random() - 0.5) * 40,
                                y: -20 - Math.random() * 20,
                                opacity: [0, 1, 0],
                              }}
                              exit={{ opacity: 0 }}
                              transition={{
                                duration: 1,
                                delay: i * 0.1,
                                repeat: Infinity,
                              }}
                              style={{
                                left: "50%",
                                top: "50%",
                              }}
                            />
                          ))}
                        </>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              {/* Power Level Indicator with animated text */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.1 }}
                className="ml-4 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 backdrop-blur-sm border border-orange-500/30 rounded-full cursor-default"
              >
                <div className="flex items-center gap-2">
                  <motion.span
                    className="text-xs font-bold text-gray-400"
                    animate={{
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    POWER:
                  </motion.span>

                  {/* Animated counter effect */}
                  <span className="flex">
                    {["9", "0", "0", "0", "+"].map((char, i) => (
                      <motion.span
                        key={i}
                        className="text-xs font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent"
                        animate={{
                          y: [0, -2, 0],
                        }}
                        transition={{
                          delay: i * 0.1,
                          duration: 1,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Mobile Menu Button with animation */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden relative p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 blur-lg bg-orange-500/30 rounded-full -z-10"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          </div>
        </div>

        {/* Enhanced Progress Bar with smooth tracking and glow effect */}
        <div className="relative h-1 bg-gray-900/50 overflow-hidden">
          {/* Background shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/20 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Main progress bar */}
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 origin-left relative"
            style={{ scaleX }}
          >
            {/* Animated glow effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 blur-sm"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Moving highlight */}
            <motion.div
              className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white/80 to-transparent"
              animate={{
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* End cap indicator */}
          <motion.div
            className="absolute top-0 h-full w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{
              left: `${scrollYProgress.get() * 100}%`,
            }}
            animate={{
              opacity: scrollYProgress.get() > 0 ? [0.6, 1, 0.6] : 0,
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          />
        </div>
      </motion.nav>

      {/* Mobile Menu with enhanced text animations */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-20 right-0 bottom-0 w-80 bg-gradient-to-br from-black via-gray-900 to-black border-l-2 border-orange-500/30 z-40 md:hidden overflow-y-auto"
            >
              <div className="px-6 py-8 space-y-4">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.name.toLowerCase();

                  return (
                    <motion.button
                      key={item.name}
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, x: 10 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection(item.name.toLowerCase())}
                      className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 relative group overflow-hidden ${
                        isActive
                          ? "bg-gradient-to-r from-orange-500/20 to-yellow-500/20 border-2 border-orange-500/50"
                          : "bg-gray-800/50 border-2 border-gray-700/50 hover:border-orange-500/50"
                      }`}
                    >
                      {/* Animated background */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                        animate={
                          isActive
                            ? {
                                opacity: [0.1, 0.2, 0.1],
                              }
                            : {}
                        }
                        transition={{ duration: 2, repeat: Infinity }}
                      />

                      <div className="relative flex items-center gap-4">
                        <Icon
                          className={`w-6 h-6 transition-transform duration-300 group-hover:rotate-12 ${
                            isActive ? "text-orange-500" : "text-gray-400"
                          }`}
                        />

                        {/* Animated text */}
                        <span className="flex text-lg font-bold">
                          {item.name.split("").map((letter, i) => (
                            <motion.span
                              key={i}
                              className={
                                isActive ? "text-white" : "text-gray-300"
                              }
                              whileHover={{
                                y: -2,
                                color: "#f97316",
                              }}
                              transition={{
                                delay: i * 0.03,
                              }}
                            >
                              {letter}
                            </motion.span>
                          ))}
                        </span>

                        {/* Active indicator */}
                        {isActive && (
                          <motion.div
                            layoutId="mobileActive"
                            className="ml-auto w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500"
                            animate={{
                              scale: [1, 1.3, 1],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                            }}
                          />
                        )}
                      </div>
                    </motion.button>
                  );
                })}

                {/* Decorative bottom section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 pt-8 border-t border-gray-700"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="inline-block mb-3"
                    >
                      <Flame className="w-12 h-12 text-orange-500" />
                    </motion.div>

                    {/* Animated tagline */}
                    <div className="flex justify-center mb-2">
                      {"Unleash Your Power".split("").map((letter, i) => (
                        <motion.span
                          key={i}
                          className="text-sm text-gray-400"
                          animate={{
                            y: [0, -3, 0],
                          }}
                          transition={{
                            delay: i * 0.05,
                            duration: 1,
                            repeat: Infinity,
                            repeatDelay: 2,
                          }}
                        >
                          {letter === " " ? "\u00A0" : letter}
                        </motion.span>
                      ))}
                    </div>

                    <motion.p
                      className="text-xs text-orange-500 font-bold mt-2"
                      animate={{
                        opacity: [0.5, 1, 0.5],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      OVER 9000!
                    </motion.p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
