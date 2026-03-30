"use client"
import Image from "next/image";
import { socialLinks } from "./data";
import { useState } from "react";

export default function LinkCircle() {

  return (
    <div className="absolute h-screen w-screen flex items-center justify-center"
      style={{
        // Opacity starts at 1.0. 
        // As --scroll-offset grows, opacity shrinks.
        // Multiply by 5 so it disappears quickly (at 20% scroll).
        opacity: `calc(1 - var(--scroll-offset, 0) * 15)`,
        // Disable clicks when it's mostly faded out
        pointerEvents: `calc(1 - var(--scroll-offset, 0) * 5) < 0.1 ? 'none' : 'auto'` as any
      }}>
      <div 
        className="flex flex-col items-center justify-center">
            <div className="z-20 flex flex-col items-center justify-center">
              <a href="https://discord.gg/XSrTvXJcsw" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center"
              >
                <h1 className="font-qos text-xl text-white">
                  PROJECT
                </h1>
                <h1 className="font-qos text-5xl text-white">
                  CONSOLATION
                </h1>
              </a>
              <div 
                className="flex flex-row items-center justify-between w-60"
              >
                {socialLinks.map(socialLink=>
                  (<a  target="_blank" 
                    key={socialLink.tag} 
                    href={socialLink.url}
                  >
                    <Image src={socialLink.img} alt={socialLink.tag} 
                    width={socialLink.width} height={socialLink.height}
                    className="hover:scale-[1.1] transition ease-in bg-transparent"/>
                  </a>)
                )}
            </div>
          </div>
        </div>
    </div>
  );
}
