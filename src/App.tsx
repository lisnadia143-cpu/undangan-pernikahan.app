import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Calendar, MapPin, Instagram, Volume2, VolumeX, Mail, ChevronDown, Award } from "lucide-react";
import Envelope from "./components/Envelope";
import Countdown from "./components/Countdown";
import MusicPlayer from "./components/MusicPlayer";
import LocationMap from "./components/LocationMap";
import PhotoGallery from "./components/PhotoGallery";
import RSVPSection from "./components/RSVPSection";
import GuestbookSection from "./components/GuestbookSection";
import {
  COUPLE_DETAILS,
  AKAD_DETAILS,
  RESEPSI_DETAILS,
  GALLERY_IMAGES,
  GALLERY_VIDEOS,
  BACKGROUND_MUSIC_URL,
} from "./weddingData";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [couple, setCouple] = useState(COUPLE_DETAILS);
  const [akad, setAkad] = useState(AKAD_DETAILS);
  const [resepsi, setResepsi] = useState(RESEPSI_DETAILS);
  const [weddingDateStr, setWeddingDateStr] = useState("Minggu, 18 Oktober 2026");

  // Retrieve guest name from URL Query Parameters (?to=Nama+Tamu)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to") || params.get("recipient") || params.get("u") || "";
    setGuestName(to);
  }, []);

  // Fetch dynamic wedding details from the backend proxy
  useEffect(() => {
    async function loadWeddingDetails() {
      try {
        const res = await fetch("/api/wedding-details");
        if (!res.ok) throw new Error("Gagal mengambil data dari API");
        const json = await res.json();
        if (json.status === "success" && json.data && json.data.length > 0) {
          const apiData = json.data[0];
          
          const capitalizeWords = (str: string) => {
            if (!str) return "";
            return str
              .toLowerCase()
              .split(" ")
              .map((word) => {
                if (word === "dan" || word === "yg" || word === "di" || word === "ke") return word;
                return word.charAt(0).toUpperCase() + word.slice(1);
              })
              .join(" ");
          };

          const formatParentName = (name: string) => {
            let formatted = capitalizeWords(name);
            formatted = formatted.replace(/^Bpk\b/i, "Bpk.");
            formatted = formatted.replace(/^Ibu\b/i, "Ibu.");
            return formatted;
          };

          const getWIBTime = (dateStr: string) => {
            try {
              const d = new Date(dateStr);
              if (isNaN(d.getTime())) return null;
              
              const formatterTime = new Intl.DateTimeFormat("id-ID", {
                timeZone: "Asia/Jakarta",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
              });
              
              const formatterDate = new Intl.DateTimeFormat("id-ID", {
                timeZone: "Asia/Jakarta",
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
              });
              
              return {
                time: formatterTime.format(d) + " WIB",
                formattedDate: formatterDate.format(d)
              };
            } catch (e) {
              return null;
            }
          };

          const groomNick = capitalizeWords(apiData.nama_pengantin_pria);
          const groomFull = groomNick === "Rian" ? "Rian Wijaya, S.T." : groomNick;
          
          const brideNick = capitalizeWords(apiData.nama_pengantin_wanita);
          const brideFull = brideNick === "Lisna" ? "Lisnadia Putri, S.Kom." : brideNick;

          const groomParentsText = apiData.nama_ortu_pengantin_pria || "";
          let groomFather = "Bpk. H. Gunawan Wijaya";
          let groomMother = "Ibu Hj. Hartini";
          if (groomParentsText) {
            const parts = groomParentsText.split(/\bdan\b/i);
            if (parts.length >= 2) {
              groomFather = formatParentName(parts[0].trim());
              groomMother = formatParentName(parts[1].trim());
            } else {
              groomFather = formatParentName(groomParentsText);
              groomMother = "";
            }
          }

          const brideParentsText = apiData.nama_ortu_pengantin_wanita || "";
          let brideFather = "Bpk. H. Ahmad Dahlan";
          let brideMother = "Ibu Hj. Rosmaini";
          if (brideParentsText) {
            const parts = brideParentsText.split(/\bdan\b/i);
            if (parts.length >= 2) {
              brideFather = formatParentName(parts[0].trim());
              brideMother = formatParentName(parts[1].trim());
            } else {
              brideFather = formatParentName(brideParentsText);
              brideMother = "";
            }
          }

          setCouple({
            groom: {
              ...COUPLE_DETAILS.groom,
              fullName: groomFull,
              nickName: groomNick,
              fatherName: groomFather,
              motherName: groomMother,
            },
            bride: {
              ...COUPLE_DETAILS.bride,
              fullName: brideFull,
              nickName: brideNick,
              fatherName: brideFather,
              motherName: brideMother,
            }
          });

          const akadWIB = getWIBTime(apiData.tanggal_akad);
          const resepsiWIB = getWIBTime(apiData.tanggal_resepsi);

          if (akadWIB) {
            setWeddingDateStr(akadWIB.formattedDate);
          }

          setAkad((prev) => ({
            ...prev,
            date: apiData.tanggal_akad || prev.date,
            time: akadWIB ? `${akadWIB.time} - Selesai` : prev.time,
            locationName: apiData.lokasi_akad || prev.locationName,
          }));

          setResepsi((prev) => ({
            ...prev,
            date: apiData.tanggal_resepsi || prev.date,
            time: resepsiWIB ? `${resepsiWIB.time} - Selesai` : prev.time,
            locationName: apiData.lokasi_resepsi || prev.locationName,
          }));
        }
      } catch (err) {
        console.error("Gagal memuat detail pernikahan dari API:", err);
      }
    }
    loadWeddingDetails();
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true); // Start background music on open
  };

  const coupleNames = `${couple.groom.nickName} & ${couple.bride.nickName}`;
  const monogram = `${couple.groom.nickName ? couple.groom.nickName.charAt(0).toUpperCase() : "R"}${couple.bride.nickName ? couple.bride.nickName.charAt(0).toUpperCase() : "L"}`;

  return (
    <div className="min-h-screen bg-natural-bg text-natural-ink font-sans selection:bg-natural-accent/30 selection:text-natural-olive transition-colors duration-500 overflow-x-hidden">
      {/* Envelope Cover Screen */}
      <AnimatePresence>
        {!isOpen && (
          <Envelope onOpen={handleOpenInvitation} guestName={guestName} coupleNames={coupleNames} monogram={monogram} />
        )}
      </AnimatePresence>

      {/* Main Content (Revealed after Envelope is opened) */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative pb-24"
        >
          {/* Floating Background Music Control */}
          <MusicPlayer
            url={BACKGROUND_MUSIC_URL}
            autoPlay={true}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />

          {/* SECTION 1: HERO BANNER */}
          <section className="relative h-screen flex flex-col items-center justify-between py-16 px-4 overflow-hidden text-center text-stone-100">
            {/* Dark background parallax image */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920"
                alt="Wedding Cover"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-[0.35]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-natural-bg" />
            </div>

            {/* Top Monogram */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="z-10 mt-6"
            >
              <div className="w-16 h-16 rounded-full border border-natural-accent/40 flex items-center justify-center bg-natural-olive/70 backdrop-blur-sm mx-auto shadow-lg shadow-black/20">
                <span className="font-serif text-xl text-natural-accent tracking-widest font-light">{monogram}</span>
              </div>
            </motion.div>

            {/* Couple names and core info */}
            <div className="z-10 max-w-2xl px-4 space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-xs uppercase tracking-[0.4em] text-natural-accent font-bold"
              >
                Maha Suci Allah yang mempersatukan kami
              </motion.span>

              <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.7, duration: 1.2 }}
                className="font-serif text-5xl md:text-7xl font-light tracking-wide py-4 text-stone-100"
              >
                {coupleNames}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 1 }}
                className="font-serif text-sm md:text-base italic text-stone-300 font-light max-w-md mx-auto"
              >
                "Kami mengundang Anda untuk merayakan cinta, kebahagiaan, dan babak baru kehidupan kami."
              </motion.p>
            </div>

            {/* Bottom reminder & scroll indicator */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
              className="z-10 space-y-3"
            >
              <div className="font-serif text-xs md:text-sm tracking-widest uppercase text-natural-accent font-bold bg-natural-olive/80 backdrop-blur-md py-2 px-5 rounded-full border border-natural-accent/20">
                {weddingDateStr}
              </div>
              <div className="flex flex-col items-center justify-center text-stone-400 gap-1 mt-4">
                <span className="text-[10px] tracking-[0.2em] uppercase font-light">Scroll ke bawah</span>
                <ChevronDown className="w-4 h-4 animate-bounce text-natural-accent" />
              </div>
            </motion.div>
          </section>

          {/* SECTION 2: QURAN VERSE / HOLY QUOTE */}
          <section className="py-20 px-6 max-w-4xl mx-auto text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-[1px] bg-gradient-to-r from-transparent via-natural-accent/55 to-transparent" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="space-y-6"
            >
              <Heart className="w-8 h-8 text-natural-olive mx-auto opacity-70 fill-natural-bg" />
              <p className="font-serif text-lg md:text-xl text-natural-ink/90 italic leading-relaxed font-light max-w-3xl mx-auto">
                "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir."
              </p>
              <p className="text-xs tracking-widest font-bold uppercase text-natural-olive">
                — QS. Ar-Rum: 21
              </p>
            </motion.div>
          </section>

          {/* SECTION 3: MEMPELAI (THE COUPLE) */}
          <section className="py-20 px-6 bg-white/40">
            <div className="max-w-5xl mx-auto text-center space-y-16">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-natural-olive font-bold">
                  Kedua Mempelai
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-natural-ink font-light">
                  Assalamualaikum Wr. Wb.
                </h2>
                <p className="text-xs md:text-sm text-natural-ink/75 max-w-md mx-auto leading-relaxed">
                  Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan syukuran pernikahan putra-putri kami:
                </p>
              </div>

              {/* Groom and Bride Profiles */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
                {/* Groom Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="flex flex-col items-center space-y-4 max-w-sm w-full"
                >
                  <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-natural-accent p-1.5 bg-white shadow-md">
                    <img
                      src={couple.groom.photo}
                      alt={couple.groom.fullName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-natural-olive">
                      {couple.groom.fullName}
                    </h3>
                    <p className="text-xs text-natural-ink/60 tracking-widest uppercase font-medium">
                      — {couple.groom.nickName} —
                    </p>
                  </div>
                  <div className="text-xs text-natural-ink/70 font-light leading-relaxed">
                    Putra dari:
                    <p className="font-bold text-natural-ink text-sm mt-0.5">
                      {couple.groom.fatherName}
                    </p>
                    {couple.groom.motherName && (
                      <>
                        <p className="text-[11px]">dan</p>
                        <p className="font-bold text-natural-ink text-sm">
                          {couple.groom.motherName}
                        </p>
                      </>
                    )}
                  </div>
                  <a
                    href={`https://instagram.com/${couple.groom.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-natural-accent text-natural-olive hover:text-natural-ink hover:border-natural-olive text-[11px] font-bold transition-colors bg-white shadow-sm"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    @{couple.groom.instagram}
                  </a>
                </motion.div>

                {/* Golden Heart Divider */}
                <div className="hidden md:flex flex-col items-center justify-center text-natural-accent/60 relative">
                  <div className="h-20 w-[1px] bg-gradient-to-b from-natural-accent/60 to-transparent mb-3" />
                  <Heart className="w-6 h-6 animate-pulse text-natural-accent" />
                  <div className="h-20 w-[1px] bg-gradient-to-t from-natural-accent/60 to-transparent mt-3" />
                </div>

                {/* Bride Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="flex flex-col items-center space-y-4 max-w-sm w-full"
                >
                  <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-natural-accent p-1.5 bg-white shadow-md">
                    <img
                      src={couple.bride.photo}
                      alt={couple.bride.fullName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-natural-olive">
                      {couple.bride.fullName}
                    </h3>
                    <p className="text-xs text-natural-ink/60 tracking-widest uppercase font-medium">
                      — {couple.bride.nickName} —
                    </p>
                  </div>
                  <div className="text-xs text-natural-ink/70 font-light leading-relaxed">
                    Putri dari:
                    <p className="font-bold text-natural-ink text-sm mt-0.5">
                      {couple.bride.fatherName}
                    </p>
                    {couple.bride.motherName && (
                      <>
                        <p className="text-[11px]">dan</p>
                        <p className="font-bold text-natural-ink text-sm">
                          {couple.bride.motherName}
                        </p>
                      </>
                    )}
                  </div>
                  <a
                    href={`https://instagram.com/${couple.bride.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-natural-accent text-natural-olive hover:text-natural-ink hover:border-natural-olive text-[11px] font-bold transition-colors bg-white shadow-sm"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    @{couple.bride.instagram}
                  </a>
                </motion.div>
              </div>
            </div>
          </section>

          {/* SECTION 4: COUNTDOWN & REMINDER */}
          <section className="py-20 px-6 relative overflow-hidden bg-stone-900 text-stone-100">
            {/* Background image blur */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=1200"
                alt="Countdown Background"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-[0.2] blur-[2px]"
              />
              <div className="absolute inset-0 bg-natural-olive/60" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.3em] text-natural-accent font-semibold">
                  Menghitung Hari
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-stone-200 font-light">
                  Momen Istimewa Menanti
                </h2>
                <p className="text-xs text-stone-400 max-w-md mx-auto">
                  Setiap detik berlalu membawa kami semakin dekat ke hari persatuan suci kami.
                </p>
              </div>

              {/* Real Countdown timer */}
              <Countdown targetDate={akad.date} />
            </div>
          </section>

          {/* SECTION 5: LOKASI & DETAIL ACARA (LOCATION & MAP) */}
          <section className="py-20 px-6">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-natural-olive font-bold">
                  Waktu &amp; Lokasi
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-natural-ink font-light">
                  Pelaksanaan Acara
                </h2>
                <p className="text-xs text-natural-ink/75 max-w-md mx-auto leading-relaxed">
                  Kami sangat mengharapkan kehadiran Anda dalam prosesi suci pernikahan kami.
                </p>
              </div>

              {/* Location Cards & Embed Maps */}
              <LocationMap akad={akad} resepsi={resepsi} />
            </div>
          </section>

          {/* SECTION 6: GALERI FOTO & VIDEO (GALLERY) */}
          <section className="py-20 px-6 bg-white/40">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-natural-olive font-bold">
                  Galeri Kebahagiaan
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-natural-ink font-light">
                  Momen Prewedding
                </h2>
                <p className="text-xs text-natural-ink/75 max-w-sm mx-auto leading-relaxed">
                  Merekam sekilas jejak kisah kasih kami sebelum melangkah menuju gerbang ikatan suci pernikahan.
                </p>
              </div>

              {/* Grid and interactive lightboxes */}
              <PhotoGallery images={GALLERY_IMAGES} videos={GALLERY_VIDEOS} />
            </div>
          </section>

          {/* SECTION 7: RSVP (REAL-TIME CONFIRMATION) */}
          <section className="py-20 px-6">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-natural-olive font-bold">
                  Konfirmasi Kehadiran
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-natural-ink font-light">
                  RSVP Tamu Undangan
                </h2>
                <p className="text-xs text-natural-ink/75 max-w-md mx-auto leading-relaxed">
                  Demi kelancaran dan kesuksesan prosesi, mohon kesediaan Bapak/Ibu/Saudara/i untuk mengisi formulir kehadiran di bawah ini secara real-time.
                </p>
              </div>

              {/* Real-time interactive RSVP section with living statistic counter */}
              <RSVPSection />
            </div>
          </section>

          {/* SECTION 8: BUKU TAMU & UCAPAN (GUESTBOOK) */}
          <section className="py-20 px-6 bg-white/40">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-natural-olive font-bold">
                  Doa Restu Anda
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-natural-ink font-light">
                  Kolom Ucapan &amp; Buku Tamu
                </h2>
                <p className="text-xs text-natural-ink/75 max-w-md mx-auto leading-relaxed">
                  Goresan pena doa dan restu tulus Anda akan menjadi berkat indah bagi langkah awal kehidupan pernikahan kami.
                </p>
              </div>

              {/* Interactive Guestbook and real-time wish wall */}
              <GuestbookSection />
            </div>
          </section>

          {/* SECTION 9: FOOTER CLOSING */}
          <footer className="py-20 px-6 text-center border-t border-natural-accent/30">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="w-16 h-[1px] bg-natural-accent mx-auto" />
              <p className="font-serif text-sm md:text-base text-natural-ink/80 italic font-light leading-relaxed">
                "Merupakan suatu kehormatan dan kebahagiaan yang tiada tara bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu bagi lembaran baru kehidupan rumah tangga kami."
              </p>
              <div className="space-y-2 pt-4">
                <p className="text-xs text-natural-ink/60 uppercase tracking-widest font-medium">Kami yang berbahagia,</p>
                <h3 className="font-serif text-3xl text-natural-olive tracking-wider font-bold">
                  {coupleNames}
                </h3>
                <p className="text-[10px] text-natural-ink/50 tracking-wider">
                  Beserta Segenap Keluarga Besar
                </p>
              </div>
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-natural-accent/40 to-transparent my-8" />
              <p className="text-[10px] text-natural-ink/40 tracking-widest uppercase font-light">
                &copy; 2026 {coupleNames}. All Rights Reserved.
              </p>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}
