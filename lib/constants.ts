export const DBZ_CHARACTERS = [
  {
    id: 1,
    name: "Goku",
    title: "Saiyan Warrior",
    power: "Super Saiyan God",
    color: "from-orange-500 to-yellow-500",
    // image: "https://wallpaperaccess.com/full/1695714.jpg",
    image: "/characters/goku.jpeg",
    description:
      "The legendary Saiyan warrior who has protected Earth countless times. His insatiable appetite for battle and pure heart make him the strongest fighter in Universe 7.",
    abilities: [
      "Kamehameha",
      "Instant Transmission",
      "Ultra Instinct",
      "Spirit Bomb",
    ],
    stats: {
      strength: 95,
      speed: 92,
      endurance: 88,
      ki: 98,
    },
    transformations: [
      "Super Saiyan",
      "Super Saiyan God",
      "Super Saiyan Blue",
      "Ultra Instinct",
    ],
    quote:
      "I am the hope of the universe. I am the answer to all living things that cry out for peace!",
  },
  {
    id: 2,
    name: "Vegeta",
    title: "Prince of Saiyans",
    power: "Ultra Ego",
    color: "from-blue-500 to-purple-500",
    // image: "http://getwallpapers.com/wallpaper/full/4/8/d/206832.jpg",
    image: "/characters/vegeta.jpeg",
    description:
      "The proud Prince of the Saiyan race. His rivalry with Goku pushes him to constantly surpass his limits and achieve new levels of power.",
    abilities: ["Final Flash", "Galick Gun", "Big Bang Attack", "Ultra Ego"],
    stats: {
      strength: 93,
      speed: 90,
      endurance: 91,
      ki: 95,
    },
    transformations: [
      "Super Saiyan",
      "Super Saiyan God",
      "Super Saiyan Blue",
      "Ultra Ego",
    ],
    quote:
      "I do a lot of things for pride, but this time, I'm doing it for you!",
  },
  {
    id: 3,
    name: "Gohan",
    title: "Mystic Warrior",
    power: "Beast Mode",
    color: "from-purple-500 to-pink-500",
    image:
      "https://i.pinimg.com/originals/d0/2e/69/d02e69ad08be05479659d0d61a83d055.jpg",
    description:
      "Son of Goku, Gohan possesses incredible latent power. When fully unleashed, his Beast form rivals even the gods in strength.",
    abilities: [
      "Masenko",
      "Special Beam Cannon",
      "Beast Mode",
      "Potential Unleashed",
    ],
    stats: {
      strength: 94,
      speed: 88,
      endurance: 85,
      ki: 96,
    },
    transformations: [
      "Super Saiyan",
      "Super Saiyan 2",
      "Ultimate Gohan",
      "Beast Gohan",
    ],
    quote:
      "I'm not a fighter like you, but I'll do whatever it takes to protect the ones I love!",
  },
  {
    id: 4,
    name: "Piccolo",
    title: "Namekian Guardian",
    power: "Piccolo",
    color: "from-green-500 to-emerald-600",
    image: "https://i.redd.it/vy4lhxjwo4531.jpg",
    description:
      "The wise Namekian warrior and Earth's guardian. His strategic mind and powerful abilities make him an invaluable ally.",
    abilities: [
      "Special Beam Cannon",
      "Hellzone Grenade",
      "Light Grenade",
      "Orange Form",
    ],
    stats: {
      strength: 85,
      speed: 82,
      endurance: 90,
      ki: 88,
    },
    transformations: [
      "Giant Form",
      "Fusion with Kami",
      "Potential Unleashed",
      "Orange Piccolo",
    ],
    quote:
      "The demons have been freed from their prison. I am the warrior you've heard of in legends!",
  },
  {
    id: 5,
    name: "Trunks",
    title: "Time Traveler",
    power: "Super Saiyan Rage",
    color: "from-indigo-500 to-blue-500",
    image: "https://i.redd.it/1w3nt9d7xvz31.jpg",
    description:
      "The son of Vegeta from an apocalyptic future. His determination to protect the timeline has saved countless lives.",
    abilities: [
      "Burning Attack",
      "Finish Buster",
      "Heat Dome Attack",
      "Sword of Hope",
    ],
    stats: {
      strength: 87,
      speed: 91,
      endurance: 84,
      ki: 89,
    },
    transformations: ["Super Saiyan", "Super Saiyan 2", "Super Saiyan Rage"],
    quote: "I've come from the future to warn you about the androids!",
  },
  {
    id: 6,
    name: "Frieza",
    title: "Emperor of Evil",
    power: "Black Frieza",
    color: "from-purple-600 to-gray-900",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/d3259672-dea7-47a3-ba1f-8d2071820b2c/dfi5x8z-2c58c049-c797-47f3-9aae-7d79070c99ad.png/v1/fill/w_800,h_1000/black_frieza___manga_render_by_emilieink_dfi5x8z-pre.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2QzMjU5NjcyLWRlYTctNDdhMy1iYTFmLThkMjA3MTgyMGIyY1wvZGZpNXg4ei0yYzU4YzA0OS1jNzk3LTQ3ZjMtOWFhZS03ZDc5MDcwYzk5YWQucG5nIiwiaGVpZ2h0IjoiPD0xNjAwIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiXC93bVwvZDMyNTk2NzItZGVhNy00N2EzLWJhMWYtOGQyMDcxODIwYjJjXC9lbWlsaWVpbmstNC5wbmciLCJvcGFjaXR5Ijo5NSwicHJvcG9ydGlvbnMiOjAuNDUsImdyYXZpdHkiOiJjZW50ZXIifX0.p8AC_0_51Dhth78Ebgs_p1e8DKfO3qcNfTxtfExefSg",
    description:
      "The tyrannical emperor who destroyed Planet Vegeta. His relentless pursuit of immortality and power makes him a fearsome villain.",
    abilities: ["Death Beam", "Supernova", "Death Ball", "Emperor's Edge"],
    stats: {
      strength: 96,
      speed: 94,
      endurance: 89,
      ki: 97,
    },
    transformations: [
      "First Form",
      "Final Form",
      "Golden Frieza",
      "Black Frieza",
    ],
    quote:
      "You're nothing but a repulsive monkey... and I'm going to enjoy watching you die!",
  },
  {
    id: 7,
    name: "Cell",
    title: "Perfect Being",
    power: "Perfect Form",
    color: "from-green-400 to-lime-500",
    image:
      "http://getwallpapers.com/wallpaper/full/c/d/d/1024600-popular-perfect-cell-wallpapers-1080x1920.jpg",
    description:
      "The ultimate bio-android created by Dr. Gero. Possessing the DNA of the greatest warriors, Cell seeks only perfection.",
    abilities: [
      "Kamehameha",
      "Special Beam Cannon",
      "Solar Flare",
      "Perfect Barrier",
    ],
    stats: {
      strength: 90,
      speed: 89,
      endurance: 92,
      ki: 91,
    },
    transformations: [
      "Imperfect Form",
      "Semi-Perfect Form",
      "Perfect Form",
      "Super Perfect",
    ],
    quote:
      "Now do you understand? I am the perfect warrior, I possess all of your abilities!",
  },
  {
    id: 8,
    name: "Majin Buu",
    title: "Ancient Demon",
    power: "Kid Buu",
    color: "from-pink-500 to-fuchsia-600",
    image:
      "https://i.pinimg.com/originals/1a/1e/20/1a1e209b0722f9a7cd0030c648f9c1c1.jpg",
    description:
      "An ancient force of pure destruction. Despite his childlike appearance, Kid Buu is the most dangerous form of this magical being.",
    abilities: [
      "Candy Beam",
      "Human Extinction Attack",
      "Planet Burst",
      "Regeneration",
    ],
    stats: {
      strength: 88,
      speed: 85,
      endurance: 99,
      ki: 90,
    },
    transformations: ["Innocent Buu", "Super Buu", "Kid Buu"],
    quote: "Me Buu, kill you!",
  },
];

export type Character = (typeof DBZ_CHARACTERS)[0];
