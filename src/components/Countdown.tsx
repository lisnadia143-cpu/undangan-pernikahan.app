import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface CountdownProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      
      if (difference <= 0) {
        setIsCompleted(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-center py-6">
      {isCompleted ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center font-serif text-xl md:text-2xl text-natural-accent font-medium italic py-4"
        >
          Hari Bahagia Telah Tiba!
        </motion.div>
      ) : (
        <div className="grid grid-cols-4 gap-3 md:gap-4 max-w-md w-full px-2">
          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center bg-natural-olive text-white rounded-xl md:rounded-2xl p-3.5 md:p-5 shadow-lg border border-natural-accent/10"
            >
              <span className="font-serif text-2xl md:text-3xl font-semibold text-natural-accent">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="text-[9px] md:text-[11px] uppercase tracking-widest text-natural-bg/80 font-medium mt-1">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
