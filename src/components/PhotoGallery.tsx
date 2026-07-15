import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Play, Image as ImageIcon, Film } from "lucide-react";

interface GalleryItem {
  url: string;
  caption: string;
}

interface VideoItem {
  url: string;
  poster: string;
  caption: string;
}

interface PhotoGalleryProps {
  images: GalleryItem[];
  videos: VideoItem[];
}

export default function PhotoGallery({ images, videos }: PhotoGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <div className="space-y-12">
      {/* Category Header */}
      <div className="flex justify-center gap-3 border-b border-natural-accent/30 pb-4 max-w-xs mx-auto">
        <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-natural-olive font-bold">
          <ImageIcon className="w-3.5 h-3.5" />
          Foto Momen Indah
        </span>
      </div>

      {/* Grid Images */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto px-2">
        {images.map((img, idx) => (
          <motion.div
            key={img.url}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedImage(img)}
            className="group relative aspect-square overflow-hidden rounded-[24px] border border-black/5 cursor-pointer shadow-sm hover:shadow-lg transition-all"
          >
            <img
              src={img.url}
              alt={img.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-natural-olive/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xs tracking-widest uppercase border border-white/30 px-4 py-2 rounded-full backdrop-blur-sm">
                Lihat Foto
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Videos Section */}
      <div className="space-y-8 pt-6">
        <div className="flex justify-center gap-3 border-b border-natural-accent/30 pb-4 max-w-xs mx-auto">
          <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-natural-olive font-bold">
            <Film className="w-3.5 h-3.5" />
            Video Prewedding
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto px-2">
          {videos.map((vid, idx) => (
            <motion.div
              key={vid.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-black/5 rounded-[24px] overflow-hidden shadow-sm group p-4"
            >
              <div className="aspect-video w-full bg-natural-bg rounded-2xl overflow-hidden relative">
                <video
                  src={vid.url}
                  poster={vid.poster}
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 px-2">
                <p className="font-serif text-base italic font-semibold text-natural-ink">
                  "{vid.caption}"
                </p>
                <p className="text-[10px] text-natural-olive/60 mt-1.5 uppercase tracking-widest font-semibold">
                  Pre-wedding Video Moment
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-natural-ink/98 flex flex-col items-center justify-center p-4 md:p-8"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/10"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative max-w-4xl max-h-[80vh] flex items-center justify-center"
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.caption}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
              />
            </motion.div>

            {/* Caption */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="text-natural-accent font-serif text-lg mt-6 text-center max-w-xl italic px-4"
            >
              "{selectedImage.caption}"
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
