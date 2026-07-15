import { CoupleDetails, EventDetails } from "./types";

export const COUPLE_DETAILS: CoupleDetails = {
  groom: {
    fullName: "Rian Wijaya, S.T.",
    nickName: "Rian",
    fatherName: "Bpk. H. Gunawan Wijaya",
    motherName: "Ibu Hj. Hartini",
    instagram: "rian_wijaya",
    photo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
  },
  bride: {
    fullName: "Lisnadia Putri, S.Kom.",
    nickName: "Lisna",
    fatherName: "Bpk. H. Ahmad Dahlan",
    motherName: "Ibu Hj. Rosmaini",
    instagram: "lisnadia_putri",
    photo: "https://images.unsplash.com/photo-1507504038482-7621c3383e3c?auto=format&fit=crop&q=80&w=600",
  },
};

export const AKAD_DETAILS: EventDetails = {
  title: "Akad Nikah",
  date: "2026-10-18T09:00:00", // October 18, 2026 at 09:00 WIB
  time: "09:00 - 10:30 WIB",
  locationName: "Katedral Masjid Ramlie Musofa / Ballroom Hotel Mulia",
  locationAddress: "Ballroom Utama Lantai 3, Hotel Mulia Senayan, Jl. Asia Afrika, Gelora, Jakarta Pusat",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3687352224095!2d106.79718427503738!3d-6.21493109377312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14376c66cf1%3A0xe5a1334c264a7da2!2sHotel%20Mulia%20Senayan%20Jakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid",
  mapGeoUrl: "https://maps.app.goo.gl/3fC2A9b9X368Zda2A", // Example Google Maps link
};

export const RESEPSI_DETAILS: EventDetails = {
  title: "Resepsi Pernikahan",
  date: "2026-10-18T11:00:00", // October 18, 2026 at 11:00 WIB
  time: "11:00 - 14:00 WIB",
  locationName: "Grand Ballroom, Hotel Mulia Senayan",
  locationAddress: "Grand Ballroom Utama, Hotel Mulia Senayan, Jl. Asia Afrika, Gelora, Jakarta Pusat",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3687352224095!2d106.79718427503738!3d-6.21493109377312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14376c66cf1%3A0xe5a1334c264a7da2!2sHotel%20Mulia%20Senayan%20Jakarta!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid",
  mapGeoUrl: "https://maps.app.goo.gl/3fC2A9b9X368Zda2A",
};

export const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    caption: "Momen bahagia akad nikah",
  },
  {
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
    caption: "Langkah bersama menuju masa depan",
  },
  {
    url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
    caption: "Ikatan suci dua hati",
  },
  {
    url: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=800",
    caption: "Dekorasi taman impian pernikahan",
  },
  {
    url: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=800",
    caption: "Cinta yang tulus dan murni",
  },
  {
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800",
    caption: "Selamanya bergandengan tangan",
  },
];

export const GALLERY_VIDEOS = [
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-wedding-rings-on-the-table-close-up-39833-large.mp4",
    poster: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600",
    caption: "The Rings",
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-bride-holding-a-bouquet-of-flowers-40011-large.mp4",
    poster: "https://images.unsplash.com/photo-1507504038482-7621c3383e3c?auto=format&fit=crop&q=80&w=600",
    caption: "The Bouquet",
  },
];

// Elegant royalty free instrumental classical/wedding track (Beautiful Dream - Acoustic Piano & Strings)
export const BACKGROUND_MUSIC_URL = "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3"; 

export const BACKGROUND_MUSIC_PLAYLIST = [
  {
    title: "Beautiful Dream (Acoustic Piano & Strings)",
    url: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3"
  },
  {
    title: "Canon in D (Timeless Classical Piano)",
    url: "https://www.mfiles.co.uk/mp3-downloads/pachelbel-canon-in-d.mp3"
  },
  {
    title: "Tender Affection (Soft Romantic Piano)",
    url: "https://assets.mixkit.co/music/preview/mixkit-tender-affection-105.mp3"
  }
];
