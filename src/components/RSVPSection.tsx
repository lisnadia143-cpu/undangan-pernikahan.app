import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle, Users, MessageSquare, ChevronRight, Check } from "lucide-react";
import { RSVP } from "../types";

export default function RSVPSection() {
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"yes" | "no" | "maybe">("yes");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Fetch RSVPs
  const fetchRSVPs = async () => {
    try {
      const res = await fetch("/api/rsvps");
      if (res.ok) {
        const data = await res.json();
        setRsvps(data);
      }
    } catch (err) {
      console.error("Error fetching RSVPs:", err);
    }
  };

  useEffect(() => {
    fetchRSVPs();
    
    // Set up polling interval to fetch RSVPs every 10 seconds for "real-time" experience
    const interval = setInterval(fetchRSVPs, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama tidak boleh kosong.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/rsvps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          status,
          guests: status === "no" ? 0 : guests,
          message: message.trim(),
        }),
      });

      if (res.ok) {
        const newRSVP = await res.json();
        setRsvps((prev) => [newRSVP, ...prev]);
        setIsSubmitted(true);
        setName("");
        setMessage("");
        setGuests(1);
        setStatus("yes");
        
        // Reset success state after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const data = await res.json();
        setError(data.error || "Gagal mengirim konfirmasi.");
      }
    } catch (err) {
      setError("Gagal menghubungi server. Silakan coba beberapa saat lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Stats calculation
  const stats = rsvps.reduce(
    (acc, cur) => {
      if (cur.status === "yes") {
        acc.present += cur.guests || 1;
      } else if (cur.status === "maybe") {
        acc.maybe += cur.guests || 1;
      } else if (cur.status === "no") {
        acc.absent += 1;
      }
      return acc;
    },
    { present: 0, maybe: 0, absent: 0 }
  );

  return (
    <div className="space-y-12 max-w-4xl mx-auto px-2">
      {/* RSVP Form and Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* RSVP Form Card (Left/7-cols) */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm">
          <h3 className="font-serif text-xl font-semibold text-natural-olive mb-6 pb-2 border-b border-natural-accent/30">
            Formulir RSVP Kehadiran
          </h3>

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <div className="w-16 h-16 bg-natural-bg rounded-full flex items-center justify-center mb-4 text-natural-olive border border-natural-accent/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-serif text-lg font-bold text-natural-ink">
                  Konfirmasi Terkirim!
                </h4>
                <p className="text-sm text-natural-ink/70 mt-2 max-w-sm">
                  Terima kasih banyak atas konfirmasi kehadiran Anda. Tanggapan Anda telah tercatat dalam database kami.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-xs text-natural-olive border-b border-natural-olive/50 uppercase tracking-widest font-bold hover:text-natural-ink transition-colors"
                >
                  Kirim Konfirmasi Baru
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Input Name */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                    Nama Lengkap / Rombongan
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Susanto / Keluarga Handoko"
                    className="w-full px-4 py-3 rounded-xl border border-black/10 bg-natural-bg/40 text-natural-ink focus:outline-none focus:ring-1 focus:ring-natural-olive focus:border-natural-olive transition-all text-sm placeholder-natural-ink/40"
                  />
                </div>

                {/* Radio Status Kehadiran */}
                <div className="space-y-2">
                  <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                    Konfirmasi Kehadiran
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setStatus("yes")}
                      className={`py-3 px-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        status === "yes"
                          ? "bg-natural-olive/10 border-natural-olive text-natural-olive font-bold"
                          : "border-black/5 text-natural-ink/60 bg-natural-bg/20"
                      }`}
                    >
                      <Check className={`w-4 h-4 ${status === "yes" ? "opacity-100" : "opacity-0"}`} />
                      <span className="text-xs">Hadir</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStatus("maybe")}
                      className={`py-3 px-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        status === "maybe"
                          ? "bg-amber-500/10 border-amber-500 text-amber-700 font-bold"
                          : "border-black/5 text-natural-ink/60 bg-natural-bg/20"
                      }`}
                    >
                      <span className="text-xs text-amber-500 font-bold">?</span>
                      <span className="text-xs">Ragu-ragu</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStatus("no")}
                      className={`py-3 px-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        status === "no"
                          ? "bg-red-500/10 border-red-500 text-red-700 font-bold"
                          : "border-black/5 text-natural-ink/60 bg-natural-bg/20"
                      }`}
                    >
                      <span className="text-xs text-red-500 font-bold">&times;</span>
                      <span className="text-xs">Absen</span>
                    </button>
                  </div>
                </div>

                {/* Select Guests (Only shown if yes/maybe) */}
                {status !== "no" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-1.5"
                  >
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                      Jumlah Tamu (Pax)
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border border-black/10 bg-white text-natural-ink focus:outline-none focus:ring-1 focus:ring-natural-olive focus:border-natural-olive transition-all text-sm"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} Pax
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}

                {/* Special wishes/messages */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-widest font-bold text-natural-ink/70">
                    Pesan Kehadiran (Opsional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Sampaikan ucapan khusus atau detail rombongan..."
                    rows={3}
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

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="btn-rsvp-submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-natural-olive text-white hover:opacity-90 active:scale-98 font-bold tracking-widest text-xs uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 shadow-md"
                >
                  {isSubmitting ? "Mengirim Konfirmasi..." : "KIRIM KONFIRMASI"}
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>

        {/* RSVP Stats and list (Right/5-cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Living Statistics Counter */}
          <div className="bg-white p-6 rounded-[24px] border border-black/5 shadow-sm">
            <h3 className="font-serif text-[11px] text-natural-olive uppercase tracking-widest mb-4 font-bold">
              Rekapitulasi Kehadiran
            </h3>
            
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-natural-bg/50 border border-black/5 rounded-xl p-3">
                <span className="block text-2xl font-bold text-natural-olive font-serif">
                  {stats.present}
                </span>
                <span className="text-[9px] text-natural-ink/70 uppercase tracking-widest mt-1 block font-semibold">
                  Hadir
                </span>
              </div>

              <div className="bg-amber-50 border border-black/5 rounded-xl p-3">
                <span className="block text-2xl font-bold text-amber-700 font-serif">
                  {stats.maybe}
                </span>
                <span className="text-[9px] text-natural-ink/70 uppercase tracking-widest mt-1 block font-semibold">
                  Ragu
                </span>
              </div>

              <div className="bg-red-50 border border-black/5 rounded-xl p-3">
                <span className="block text-2xl font-bold text-red-700 font-serif">
                  {stats.absent}
                </span>
                <span className="text-[9px] text-natural-ink/70 uppercase tracking-widest mt-1 block font-semibold">
                  Absen
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-natural-ink/40">
              <Users className="w-3.5 h-3.5" />
              <span>Real-time update aktif</span>
            </div>
          </div>

          {/* Guest Attendance feed */}
          <div className="bg-white p-6 rounded-[24px] border border-black/5 shadow-sm flex flex-col h-[280px]">
            <h3 className="font-serif text-[11px] text-natural-olive uppercase tracking-widest mb-3 shrink-0 font-bold">
              Daftar Konfirmasi Tamu
            </h3>

            <div className="overflow-y-auto space-y-3 pr-2 flex-1 scrollbar-thin">
              {rsvps.length === 0 ? (
                <div className="text-center py-10 text-xs text-natural-ink/40">
                  Belum ada konfirmasi kehadiran.
                </div>
              ) : (
                rsvps.slice(0, 10).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-natural-bg/40 border border-black/5 flex flex-col gap-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-natural-ink truncate max-w-[120px]">
                        {item.name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase ${
                          item.status === "yes"
                            ? "bg-natural-olive/10 text-natural-olive"
                            : item.status === "maybe"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status === "yes"
                          ? `${item.guests} Pax`
                          : item.status === "maybe"
                          ? `Ragu (${item.guests})`
                          : "Absen"}
                      </span>
                    </div>
                    {item.message && (
                      <p className="text-natural-ink/70 italic font-light mt-0.5 leading-relaxed truncate">
                        "{item.message}"
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
