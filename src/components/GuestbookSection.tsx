import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Heart, Clock, AlertCircle } from "lucide-react";
import { Wish } from "../types";

export default function GuestbookSection() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Teman");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const relations = [
    "Keluarga",
    "Sahabat",
    "Teman",
    "Rekan Kerja",
    "Tetangga",
    "Kerabat",
  ];

  const fetchWishes = async () => {
    try {
      const res = await fetch("/api/wishes");
      if (res.ok) {
        const data = await res.json();
        setWishes(data);
      }
    } catch (err) {
      console.error("Error fetching wishes:", err);
    }
  };

  useEffect(() => {
    fetchWishes();

    const interval = setInterval(fetchWishes, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama harus diisi.");
      return;
    }
    if (!message.trim()) {
      setError("Pesan atau doa ucapan harus diisi.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          relation,
          message: message.trim(),
        }),
      });

      if (res.ok) {
        const newWish = await res.json();
        setWishes((prev) => [newWish, ...prev]);
        setIsSuccess(true);
        setName("");
        setMessage("");
        
        setTimeout(() => setIsSuccess(false), 4000);
      } else {
        const data = await res.json();
        setError(data.error || "Gagal mengirim ucapan.");
      }
    } catch (err) {
      setError("Terjadi kesalahan. Silakan coba beberapa saat lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to format date in Indonesian format
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return "Baru saja";
    
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " WIB";
  };

  // Helper to get initials
  const getInitials = (nameStr: string) => {
    const parts = nameStr.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto px-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Wish Submission Form (Left/5-cols) */}
        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm">
          <h3 className="font-serif text-xl font-semibold text-natural-olive mb-6 pb-2 border-b border-natural-accent/30">
            Tulis Ucapan &amp; Doa
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Input Name */}
            <div className="space-y-1.5">
              <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                Nama Anda
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-natural-bg/40 text-natural-ink focus:outline-none focus:ring-1 focus:ring-natural-olive focus:border-natural-olive transition-all text-sm placeholder-natural-ink/40"
              />
            </div>

            {/* Select Relation */}
            <div className="space-y-1.5">
              <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                Hubungan / Kerabat
              </label>
              <select
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white text-natural-ink focus:outline-none focus:ring-1 focus:ring-natural-olive focus:border-natural-olive transition-all text-sm"
              >
                {relations.map((rel) => (
                  <option key={rel} value={rel}>
                    {rel}
                  </option>
                ))}
              </select>
            </div>

            {/* Input Message */}
            <div className="space-y-1.5">
              <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                Pesan Doa &amp; Harapan
              </label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan ucapan selamat dan doa terbaik Anda di sini..."
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-natural-bg/40 text-natural-ink focus:outline-none focus:ring-1 focus:ring-natural-olive focus:border-natural-olive transition-all text-sm resize-none placeholder-natural-ink/40"
              />
            </div>

            {/* Error Banner */}
            {error && (
              <div className="p-3 bg-red-100 border border-red-200 rounded-xl flex items-center gap-2 text-red-600 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Notification */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 bg-natural-bg border border-natural-accent rounded-xl flex items-center gap-2 text-natural-olive text-xs"
                >
                  <Heart className="w-4 h-4 text-natural-olive shrink-0 fill-current" />
                  <span>Doa ucapan Anda berhasil terkirim. Terima kasih!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              id="btn-wish-submit"
              className="w-full py-3.5 px-6 rounded-xl bg-natural-olive text-white hover:opacity-90 active:scale-98 font-bold tracking-widest text-xs uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 shadow-md"
            >
              {isSubmitting ? "Mengirim Doa..." : "KIRIM UCAPAN & DOA"}
            </button>
          </form>
        </div>

        {/* Wishes Display list (Right/7-cols) */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm flex flex-col h-[520px]">
          <h3 className="font-serif text-xl font-semibold text-natural-olive mb-6 pb-2 border-b border-natural-accent/30 shrink-0 flex items-center justify-between">
            <span>Buku Tamu &amp; Doa</span>
            <span className="text-xs font-sans text-natural-olive tracking-wider uppercase bg-natural-olive/10 px-3 py-1 rounded-full border border-natural-olive/20 font-bold">
              {wishes.length} Doa
            </span>
          </h3>

          {/* Scrollable Guestbook */}
          <div className="overflow-y-auto pr-2 space-y-4 flex-1 scrollbar-thin">
            {wishes.length === 0 ? (
              <div className="text-center py-20 text-natural-ink/40 text-sm">
                Belum ada ucapan doa. Jadilah yang pertama memberikan doa restu!
              </div>
            ) : (
              wishes.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.05, 0.4), duration: 0.5 }}
                  className="bg-natural-bg/30 border border-black/5 rounded-xl p-4 flex items-start gap-3.5 relative hover:border-natural-accent transition-all duration-300"
                >
                  {/* Initials Avatar */}
                  <div className="w-10 h-10 rounded-full bg-natural-accent text-natural-ink flex items-center justify-center shrink-0 font-serif text-xs font-semibold">
                    {getInitials(item.name)}
                  </div>

                  {/* Comment Details */}
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-natural-ink text-sm">
                          {item.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider bg-natural-bg text-natural-olive uppercase">
                          {item.relation}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-natural-ink/40">
                        <Clock className="w-3 h-3" />
                        <span>{formatDateTime(item.timestamp)}</span>
                      </div>
                    </div>
                    <p className="text-natural-ink/80 text-xs leading-relaxed whitespace-pre-line font-light italic mt-1.5 font-serif">
                      "{item.message}"
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
