"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, Star, Flame } from "lucide-react";
import Image from "next/image";
import { Character } from "@/lib/constants";

interface CharacterModalProps {
  character: Character | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CharacterModal({
  character,
  isOpen,
  onClose,
}: CharacterModalProps) {
  if (!character) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-10 z-50 overflow-hidden"
          >
            <div className="relative h-full w-full max-w-6xl mx-auto bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-3xl border-2 border-orange-500/50 shadow-2xl overflow-y-auto">
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-6 right-6 z-10 p-3 bg-red-500/20 hover:bg-red-500/40 backdrop-blur-md rounded-full border border-red-500/50 transition-colors"
              >
                <X className="w-6 h-6 text-red-500 cursor-pointer" />
              </motion.button>

              {/* Content */}
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                {/* Left Side - Image */}
                <div className="relative">
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative h-96 md:h-full rounded-2xl overflow-hidden"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${character.color} opacity-20`}
                    />
                    <Image
                      src={character.image}
                      alt={character.name}
                      fill
                      className="object-cover"
                    />

                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-0 border-4 border-transparent rounded-2xl"
                      animate={{
                        borderColor: [
                          "rgba(255,140,0,0.5)",
                          "rgba(255,255,0,0.5)",
                          "rgba(255,140,0,0.5)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>

                  {/* Power Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-gradient-to-r ${character.color} rounded-full font-bold text-white shadow-lg flex items-center gap-2`}
                  >
                    <Zap className="w-5 h-5" />
                    {character.power}
                  </motion.div>
                </div>

                {/* Right Side - Info */}
                <div className="space-y-6">
                  {/* Header */}
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Flame className="w-8 h-8 text-orange-500" />
                      <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                        {character.name}
                      </h2>
                    </div>
                    <p className="text-xl text-gray-400">{character.title}</p>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-300 leading-relaxed text-lg"
                  >
                    {character.description}
                  </motion.p>

                  {/* Quote */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="border-l-4 border-orange-500 pl-4 py-2 bg-orange-500/10 rounded-r-lg"
                  >
                    <p className="text-orange-400 italic font-medium">
                      &quot;{character.quote}&quot;
                    </p>
                  </motion.div>

                  {/* Stats */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="space-y-3"
                  >
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      <Star className="w-6 h-6 text-yellow-500" />
                      Power Stats
                    </h3>
                    {Object.entries(character.stats).map(
                      ([stat, value], index) => (
                        <div key={stat}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400 capitalize">
                              {stat}
                            </span>
                            <span className="text-orange-500 font-bold">
                              {value}%
                            </span>
                          </div>
                          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${value}%` }}
                              transition={{
                                delay: 0.7 + index * 0.1,
                                duration: 1,
                              }}
                              className={`h-full bg-gradient-to-r ${character.color} rounded-full`}
                            />
                          </div>
                        </div>
                      ),
                    )}
                  </motion.div>

                  {/* Abilities */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                      <Zap className="w-6 h-6 text-yellow-500" />
                      Special Abilities
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {character.abilities.map((ability, index) => (
                        <motion.span
                          key={ability}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.9 + index * 0.1,
                            type: "spring",
                          }}
                          className="px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 border border-orange-500/30 rounded-full text-sm text-gray-300 hover:border-orange-500 transition-colors"
                        >
                          {ability}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Transformations */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                      <Flame className="w-6 h-6 text-orange-500" />
                      Transformations
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {character.transformations.map((form, index) => (
                        <motion.div
                          key={form}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 1.1 + index * 0.1 }}
                          className={`p-3 bg-gradient-to-r ${character.color} rounded-lg text-center font-bold text-white text-sm shadow-lg`}
                        >
                          {form}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
