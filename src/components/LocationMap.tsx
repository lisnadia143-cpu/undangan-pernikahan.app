import { motion } from "motion/react";
import { MapPin, Calendar, ExternalLink, Clock } from "lucide-react";
import { EventDetails } from "../types";

interface LocationMapProps {
  akad: EventDetails;
  resepsi: EventDetails;
}

export default function LocationMap({ akad, resepsi }: LocationMapProps) {
  // Calendar URL Generator
  const generateGoogleCalendarUrl = (event: EventDetails) => {
    const start = "20261018T090000";
    const end = "20261018T140000";
    const title = encodeURIComponent("Pernikahan Rian & Lisna");
    const details = encodeURIComponent(
      "Menghadiri Akad & Resepsi Pernikahan Rian Wijaya & Lisnadia Putri di Hotel Mulia Senayan, Jakarta Pusat."
    );
    const location = encodeURIComponent(event.locationAddress);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
  };

  return (
    <div className="space-y-12">
      {/* Event Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Akad Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm relative overflow-hidden flex flex-col justify-between"
        >
          {/* Decorative Corner Ornament */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-natural-accent/30 rounded-tr-[24px] pointer-events-none" />
          
          <div className="space-y-5">
            <span className="font-serif text-natural-olive text-xl font-semibold tracking-wide border-b border-natural-accent/30 pb-2 block w-max">
              {akad.title}
            </span>
 
            <div className="space-y-4 text-natural-ink/85">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-natural-olive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-natural-ink text-sm">Hari &amp; Tanggal</h4>
                  <p className="text-sm">Minggu, 18 Oktober 2026</p>
                </div>
              </div>
 
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-natural-olive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-natural-ink text-sm">Waktu</h4>
                  <p className="text-sm">{akad.time}</p>
                </div>
              </div>
 
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-natural-olive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-natural-ink text-sm">Tempat</h4>
                  <p className="text-sm font-semibold text-natural-olive">{akad.locationName}</p>
                  <p className="text-xs text-natural-ink/70 mt-1 leading-relaxed">
                    {akad.locationAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
 
          <div className="mt-8 pt-4 border-t border-black/5 flex flex-col sm:flex-row gap-3">
            <a
              href={akad.mapGeoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-natural-olive/30 text-natural-olive hover:bg-natural-bg/50 text-xs font-semibold tracking-widest transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              PETUNJUK JALAN
            </a>
            <a
              href={generateGoogleCalendarUrl(akad)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-natural-olive text-white hover:opacity-90 text-xs font-semibold tracking-widest transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              PENGINGAT
            </a>
          </div>
        </motion.div>

        {/* Resepsi Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="bg-white p-6 md:p-8 rounded-[24px] border border-black/5 shadow-sm relative overflow-hidden flex flex-col justify-between"
        >
          {/* Decorative Corner Ornament */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-natural-accent/30 rounded-tr-[24px] pointer-events-none" />
 
          <div className="space-y-5">
            <span className="font-serif text-natural-olive text-xl font-semibold tracking-wide border-b border-natural-accent/30 pb-2 block w-max">
              {resepsi.title}
            </span>
 
            <div className="space-y-4 text-natural-ink/85">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-natural-olive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-natural-ink text-sm">Hari &amp; Tanggal</h4>
                  <p className="text-sm">Minggu, 18 Oktober 2026</p>
                </div>
              </div>
 
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-natural-olive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-natural-ink text-sm">Waktu</h4>
                  <p className="text-sm">{resepsi.time}</p>
                </div>
              </div>
 
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-natural-olive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-natural-ink text-sm">Tempat</h4>
                  <p className="text-sm font-semibold text-natural-olive">{resepsi.locationName}</p>
                  <p className="text-xs text-natural-ink/70 mt-1 leading-relaxed">
                    {resepsi.locationAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
 
          <div className="mt-8 pt-4 border-t border-black/5 flex flex-col sm:flex-row gap-3">
            <a
              href={resepsi.mapGeoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-natural-olive/30 text-natural-olive hover:bg-natural-bg/50 text-xs font-semibold tracking-widest transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              PETUNJUK JALAN
            </a>
            <a
              href={generateGoogleCalendarUrl(resepsi)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-natural-olive text-white hover:opacity-90 text-xs font-semibold tracking-widest transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              PENGINGAT
            </a>
          </div>
        </motion.div>
      </div>

      {/* Embedded Map Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto bg-white rounded-[24px] overflow-hidden border border-black/5 shadow-md"
      >
        <div className="h-96 w-full relative">
          <iframe
            src={resepsi.mapEmbedUrl}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          />
        </div>
      </motion.div>
    </div>
  );
}
