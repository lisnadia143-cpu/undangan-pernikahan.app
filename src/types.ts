export interface RSVP {
  id: string;
  name: string;
  status: "yes" | "no" | "maybe";
  guests: number;
  message: string;
  timestamp: string;
}

export interface Wish {
  id: string;
  name: string;
  relation: string;
  message: string;
  timestamp: string;
}

export interface CoupleDetails {
  bride: {
    fullName: string;
    nickName: string;
    fatherName: string;
    motherName: string;
    instagram: string;
    photo: string;
  };
  groom: {
    fullName: string;
    nickName: string;
    fatherName: string;
    motherName: string;
    instagram: string;
    photo: string;
  };
}

export interface EventDetails {
  title: string;
  date: string; // ISO date string or human-readable
  time: string;
  locationName: string;
  locationAddress: string;
  mapEmbedUrl: string;
  mapGeoUrl: string;
}
