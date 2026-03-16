"use client";

import React, { useState, useCallback } from 'react';
import * as Tone from 'tone';
import { Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SurpriseGift() {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const playToot = useCallback(async () => {
    await Tone.start();
    
    // Simple synthesis for a "toot" sound using Tone.js
    // Changed Tone.LowpassFilter to Tone.Filter with "lowpass" type for compatibility with Tone.js v14/v15
    const filter = new Tone.Filter(200, "lowpass").toDestination();
    const synth = new Tone.NoiseSynth({
      noise: { type: "brown" },
      envelope: {
        attack: 0.05,
        decay: 0.2,
        sustain: 0,
        release: 0.1
      }
    }).connect(filter);

    const oscillator = new Tone.Oscillator({
      frequency: 60,
      type: "sawtooth",
      volume: -10
    }).connect(filter).start();

    synth.triggerAttackRelease("4n");
    
    setTimeout(() => {
      oscillator.stop();
      oscillator.dispose();
      synth.dispose();
      filter.dispose();
    }, 500);
  }, []);

  const handleClick = async () => {
    if (isOpening) return;
    
    setIsOpening(true);
    
    // Confirmation animation delay
    setTimeout(async () => {
      await playToot();
      setIsOpening(false);
      setIsOpened(true);
      
      // Reset after a moment so user can toot again
      setTimeout(() => {
        setIsOpened(false);
      }, 1000);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 animate-in fade-in zoom-in duration-700">
      <div 
        onClick={handleClick}
        className={cn(
          "relative group cursor-pointer select-none transition-all duration-300 transform",
          "hover:scale-110 active:scale-95",
          isOpening && "animate-gift-open",
          !isOpening && "animate-gift-shake"
        )}
      >
        <div className="bg-accent p-12 rounded-3xl shadow-2xl flex items-center justify-center">
          <Gift 
            className={cn(
              "w-24 h-24 text-primary transition-transform duration-300",
              isOpening ? "scale-150 rotate-12" : "group-hover:rotate-12"
            )} 
          />
        </div>
        
        {/* Glow effect */}
        <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] blur-xl -z-10 group-hover:bg-primary/30 transition-all duration-500" />
      </div>

      <button
        onClick={handleClick}
        disabled={isOpening}
        className={cn(
          "px-8 py-4 bg-accent text-accent-foreground text-3xl font-bold uppercase tracking-widest rounded-full shadow-lg transition-all duration-300",
          "hover:bg-accent/90 hover:shadow-xl hover:-translate-y-1 active:translate-y-0",
          isOpening && "opacity-50 cursor-not-allowed"
        )}
      >
        {isOpened ? "POOF!" : "open gift"}
      </button>

      <p className="text-muted-foreground font-medium text-sm animate-pulse">
        Click to reveal your surprise
      </p>
    </div>
  );
}
