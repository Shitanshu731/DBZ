"use client";

import { DBZ_CHARACTERS, Character } from "@/lib/constants";
import CharacterCard from "./CharacterCard";
import CharacterModal from "./CharacterModal";
import { motion } from "framer-motion";
import { Flame, Zap, Star } from "lucide-react";
import { useState } from "react";

export default function CharactersShowcase() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCharacter(null), 300);
  };

  return (
    <section id="heroes" className="relative py-32 px-4 overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/30 to-black" />

      {/* Floating orbs background */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: Math.random() * 400 + 200,
              height: Math.random() * 400 + 200,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, ${
                i % 2 === 0 ? "rgba(255,140,0,0.1)" : "rgba(138,43,226,0.1)"
              } 0%, transparent 70%)`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with dramatic animation */}
        <div className="text-center mb-20">
          {/* Icon group */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex justify-center items-center gap-4 mb-6"
          >
            <Flame className="w-12 h-12 text-orange-500" />
            <Zap className="w-16 h-16 text-yellow-500 drop-shadow-[0_0_30px_rgba(255,255,0,0.8)]" />
            <Star className="w-12 h-12 text-purple-500" />
          </motion.div>

          {/* Main title */}
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-6 relative"
          >
            <span className="bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl">
              LEGENDARY
            </span>
            <br />
            <span className="bg-gradient-to-r from-yellow-500 via-red-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl">
              WARRIORS
            </span>

            {/* Glowing effect */}
            <motion.div
              className="absolute inset-0 blur-3xl bg-gradient-to-r from-orange-500/20 to-yellow-500/20 -z-10"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Meet the <span className="text-orange-500 font-bold">heroes</span>{" "}
            and <span className="text-red-500 font-bold">villains</span> who
            shaped the Dragon Ball Z universe
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1 w-64 mx-auto mt-8 bg-gradient-to-r from-transparent via-orange-500 to-transparent"
          />
        </div>

        {/* Character Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DBZ_CHARACTERS.map((character, index) => (
            <CharacterCard
              key={character.id}
              {...character}
              index={index}
              onCardClick={handleCardClick}
            />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 50px rgba(255,140,0,0.8)",
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-12 py-5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full font-bold text-xl text-black overflow-hidden transition-all duration-300"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center gap-3">
              Click Any Character for Details
              <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Character Modal */}
      <CharacterModal
        character={selectedCharacter}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
