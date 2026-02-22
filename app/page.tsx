import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CharactersShowcase from "./components/CharactersShowcase";
import DragonBallsBackground from "./components/DragonBallsbackground";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden">
      <DragonBallsBackground />
      <Navbar />
      <Hero />
      <CharactersShowcase />
    </div>
  );
}
