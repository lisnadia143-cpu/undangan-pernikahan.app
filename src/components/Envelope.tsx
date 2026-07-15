import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MailOpen, MapPin, Calendar } from "lucide-react";

interface EnvelopeProps {
  onOpen: () => void;
  guestName: string;
  coupleNames?: string;
  monogram?: string;
}

export default function Envelope({ onOpen, guestName, coupleNames, monogram }: EnvelopeProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100vh" }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-natural-olive text-natural-bg px-6 py-12 md:py-16 overflow-hidden"
    >
      {/* Decorative Gold Leaf Patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4C5A9_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Elegant Corners */}
      <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-natural-accent/50 rounded-tl-lg pointer-events-none" />
      <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-natural-accent/50 rounded-tr-lg pointer-events-none" />
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-natural-accent/50 rounded-bl-lg pointer-events-none" />
      <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-natural-accent/50 rounded-br-lg pointer-events-none" />

      {/* Top Section */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-center"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-natural-accent font-medium block mb-2">
          The Wedding Celebration of
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-natural-bg tracking-wider font-light">
          {coupleNames || "Rian & Lisna"}
        </h2>
      </motion.div>

      {/* Monogram Circle & Card */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="flex flex-col items-center justify-center my-auto max-w-md w-full"
      >
        {/* Monogram Seal */}
        <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full border border-natural-accent/30 flex items-center justify-center mb-8 bg-black/20 shadow-[0_0_25px_rgba(212,197,169,0.15)]">
          <div className="absolute inset-1.5 rounded-full border-2 border-dashed border-natural-accent/20" />
          <span className="font-serif text-4xl md:text-5xl text-natural-accent tracking-widest font-light select-none">
            {monogram || "RL"}
          </span>
        </div>

        {/* Guest Card */}
        <div className="text-center bg-[#2C2C24]/40 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-[#D4C5A9]/20 shadow-2xl w-full">
          <p className="text-stone-300 text-xs tracking-widest uppercase mb-3">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <h1 className="text-xl md:text-2xl font-semibold text-natural-accent mb-2 tracking-wide truncate max-w-full px-2 font-serif italic">
            {guestName || "Tamu Undangan"}
          </h1>
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-natural-accent/40 to-transparent mx-auto my-3" />
          <p className="text-stone-300 text-xs italic">
            *Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di hari bahagia kami.
          </p>
        </div>
      </motion.div>

      {/* Button Open */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="w-full flex flex-col items-center mt-6"
      >
        <button
          onClick={onOpen}
          id="btn-buka-undangan"
          className="flex items-center gap-2.5 px-8 py-3.5 bg-natural-accent hover:bg-white text-natural-ink font-medium rounded-full shadow-lg hover:shadow-xl active:scale-95 tracking-widest transition-all duration-300 transform cursor-pointer text-xs font-semibold"
        >
          <MailOpen className="w-4 h-4" />
          BUKA UNDANGAN
        </button>
        <span className="text-[10px] text-natural-accent/60 tracking-widest uppercase mt-4">
          Powered by Rian &amp; Lisna Digital Invite
        </span>
      </motion.div>
    </motion.div>
  );
}
