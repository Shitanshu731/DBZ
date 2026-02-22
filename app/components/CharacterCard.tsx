"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Zap, Star } from "lucide-react";
import { useState } from "react";
import { Character } from "@/lib/constants";

interface CharacterCardProps extends Character {
  index: number;
  onCardClick: (character: Character) => void;
}

export default function CharacterCard({
  name,
  title,
  power,
  color,
  image,
  index,
  onCardClick,
  ...character
}: CharacterCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    onCardClick({
      name,
      title,
      power,
      color,
      image,
      ...character,
    } as Character);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.7, type: "spring" }}
      whileHover={{
        scale: 1.08,
        y: -10,
        transition: { duration: 0.4 },
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleClick}
      className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-800 hover:border-orange-500/70 transition-all duration-500 cursor-pointer"
    >
      {/* Animated glow effect */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
        animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Character image with parallax effect */}
      <div className="relative h-80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
        <motion.div
          animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-full"
        >
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover object-top"
          />
        </motion.div>

        {/* Floating power indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          className="absolute top-4 right-4 z-20"
        >
          <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-yellow-500/50 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-xs font-bold">
              CLICK FOR INFO
            </span>
          </div>
        </motion.div>

        {/* Corner accent */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-orange-500/50 group-hover:border-orange-500 transition-colors duration-300" />
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-orange-500/50 group-hover:border-orange-500 transition-colors duration-300" />
      </div>

      {/* Content section */}
      <div className="p-8 relative z-20">
        {/* Character name with icon */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-4xl font-black text-white group-hover:text-orange-500 transition-colors duration-300">
            {name}
          </h3>
          <Star className="w-6 h-6 text-yellow-500 group-hover:rotate-180 transition-transform duration-500" />
        </div>

        {/* Title */}
        <p className="text-gray-400 text-base mb-6 group-hover:text-gray-300 transition-colors">
          {title}
        </p>

        {/* Power badge */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r ${color} text-white text-sm font-bold shadow-lg`}
        >
          <Zap className="w-4 h-4" />
          {power}
        </motion.div>

        {/* Power level bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Power Level</span>
            <span>OVER 9000!</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-r ${color} rounded-full`}
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15 + 0.5,
                duration: 1.5,
                ease: "easeOut",
              }}
            />
          </div>
        </div>
      </div>

      {/* Outer glow effect on hover */}
      <motion.div
        className="absolute -inset-2 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-40 blur-2xl -z-10 transition-opacity duration-500"
        animate={
          isHovered
            ? {
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0],
              }
            : {}
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={
          isHovered
            ? {
                background: [
                  "linear-gradient(180deg, transparent 0%, rgba(255,140,0,0.1) 50%, transparent 100%)",
                  "linear-gradient(180deg, transparent 100%, rgba(255,140,0,0.1) 150%, transparent 200%)",
                ],
              }
            : {}
        }
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
}
