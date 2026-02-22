"use client";

import { motion } from "framer-motion";
import { Zap, Sparkles, Star } from "lucide-react";
import { useEffect, useState, useRef, useMemo } from "react";
import Image from "next/image";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [revealPosition, setRevealPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Generate random particle positions once
  const particlePositions = useMemo(() => {
    return [...Array(20)].map(() => ({
      initialX:
        Math.random() *
        (typeof window !== "undefined" ? window.innerWidth : 1920),
      initialY:
        Math.random() *
        (typeof window !== "undefined" ? window.innerHeight : 1080),
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      offsetY: Math.random() * -100 - 50,
    }));
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (imageContainerRef.current) {
      const rect = imageContainerRef.current.getBoundingClientRect();
      setRevealPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section className="relative min-h-screen py-16 flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0  w-full h-full opacity-20">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://cdn.pixabay.com/vimeo/486096605/space-58775.mp4?width=1280&hash=636d65c07d2a2a8a0f5f21e79fd8fc4de830a81c"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Animated gradient background with parallax */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/30 to-orange-900/30"
        animate={{
          backgroundPosition: [`0% 0%`, `100% 100%`],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Multiple energy aura effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,140,0,0.15)_0%,transparent_70%)] energy-aura" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(138,43,226,0.1)_0%,transparent_50%)] energy-aura" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,69,0,0.1)_0%,transparent_50%)] energy-aura" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particlePositions.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-500/30 rounded-full"
            initial={{
              x: particle.initialX,
              y: particle.initialY,
            }}
            animate={{
              y: [null, particle.offsetY],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Main content container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Dual Image Reveal Effect */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div
              ref={imageContainerRef}
              className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl cursor-crosshair"
              onMouseMove={handleImageMouseMove}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              {/* Back image - Vegeta */}
              <div className="absolute inset-0">
                <Image
                  src="/characters/vegeta.jpeg"
                  alt="Vegeta"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Vegeta label */}
                <div className="absolute top-6 right-6 bg-blue-500/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-white text-sm">
                  VEGETA
                </div>
              </div>

              {/* Front image - Goku with reveal effect */}
              <motion.div
                className="absolute inset-0"
                style={{
                  clipPath: isHovering
                    ? `circle(200px at ${revealPosition.x}px ${revealPosition.y}px)`
                    : "circle(100% at 50% 50%)",
                }}
                animate={{
                  transition: { duration: 0 },
                }}
              >
                <Image
                  src="/characters/goku.jpeg"
                  alt="Goku"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Goku label */}
                <div className="absolute top-6 left-6 bg-orange-500/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-white text-sm">
                  GOKU
                </div>
              </motion.div>

              {/* Hover indicator circle */}
              {isHovering && (
                <motion.div
                  className="pointer-events-none border-4 border-yellow-500 rounded-full"
                  style={{
                    width: 400,
                    height: 400,
                    left: revealPosition.x - 200,
                    top: revealPosition.y - 200,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ duration: 0.2 }}
                />
              )}

              {/* Energy border effect */}
              <motion.div
                className="absolute inset-0 border-4 border-transparent rounded-3xl"
                animate={{
                  borderColor: isHovering
                    ? [
                        "rgba(255,140,0,0.5)",
                        "rgba(59,130,246,0.5)",
                        "rgba(255,140,0,0.5)",
                      ]
                    : "rgba(255,140,0,0.3)",
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            {/* Instruction text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-center mt-6 text-gray-400 text-sm"
            >
              <Sparkles className="inline w-4 h-4 mr-2" />
              Hover to reveal the warrior within
              <Sparkles className="inline w-4 h-4 ml-2" />
            </motion.div>
          </motion.div>

          {/* Right side - Text Content */}
          <motion.div
            className="text-center lg:text-left"
            style={{
              x: mousePosition.x * 0.5,
              y: mousePosition.y * 0.5,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
          >
            {/* Animated icon constellation */}
            <div className="relative mb-8 flex justify-center lg:justify-start">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  duration: 1,
                }}
                className="relative"
              >
                <Zap className="w-24 h-24 text-yellow-500 drop-shadow-[0_0_50px_rgba(255,255,0,0.9)]" />

                {/* Orbiting icons */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0"
                >
                  <Sparkles className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 text-orange-500" />
                  <Star className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-6 text-purple-500" />
                  <Sparkles className="absolute top-1/2 left-0 -translate-y-1/2 w-6 h-6 text-blue-500" />
                  <Star className="absolute top-1/2 right-0 -translate-y-1/2 w-6 h-6 text-pink-500" />
                </motion.div>
              </motion.div>

              {/* Pulsing ring effect */}
              <motion.div
                className="absolute inset-0 border-4 border-yellow-500/30 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* Main title */}
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-8xl font-black mb-6 relative"
            >
              <span className="bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl inline-block">
                DRAGON BALL
              </span>
              <br />
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-2xl inline-block"
              >
                Z
              </motion.span>

              {/* Glowing effect behind text */}
              <motion.div
                className="absolute inset-0 blur-3xl bg-gradient-to-r from-orange-500/20 to-yellow-500/20 -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-2xl text-gray-300 mb-10 leading-relaxed"
            >
              Witness the power of{" "}
              <span className="text-orange-500 font-bold">
                Earth&apos;s mightiest warriors
              </span>
              .
              <br />
              The ultimate battle between{" "}
              <span className="text-yellow-500 font-bold">good</span> and{" "}
              <span className="text-red-500 font-bold">evil</span> begins now.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1, type: "spring", stiffness: 200 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(255,140,0,0.8)",
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-bold text-lg text-black overflow-hidden transition-all duration-300"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  Explore Warriors
                  <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-transparent border-2 border-orange-500 rounded-full font-bold text-lg text-orange-500 hover:bg-orange-500/20 transition-all duration-300 overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-orange-500/10"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  Watch Battles
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </span>
              </motion.button>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-16 grid grid-cols-3 gap-6"
            >
              {[
                { label: "Power Level", value: "OVER 9000!" },
                { label: "Warriors", value: "8+" },
                { label: "Transformations", value: "∞" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <motion.div
                    className="text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent mb-2"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-orange-500 rounded-full flex justify-center p-1">
          <motion.div
            className="w-1 h-2 bg-orange-500 rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
