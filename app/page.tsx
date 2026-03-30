"use client"
import { useEffect } from "react";
import GunBarrel from "./gunBarrel";

export default function Home(){
  useEffect(() => {
    const handleScroll = () => {
      console.log("Window Y Pixels:", window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const myAudio = new Audio('/music.mp3');
    const handleInteraction = () => {
      myAudio.play().catch(err => console.log("Autoplay blocked:", err));
    };
    document.addEventListener('click', handleInteraction, { once: true });
    return () => document.removeEventListener('click', handleInteraction);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <GunBarrel/>
    </div>
  )
}