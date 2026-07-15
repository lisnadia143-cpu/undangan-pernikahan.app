import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const PORT = 3000;
const DATA_FILE = path.join(process.cwd(), "wedding_data.json");

interface RSVP {
  id: string;
  name: string;
  status: "yes" | "no" | "maybe";
  guests: number;
  message: string;
  timestamp: string;
}

interface Wish {
  id: string;
  name: string;
  relation: string;
  message: string;
  timestamp: string;
}

const SEED_DATA = {
  rsvps: [
    {
      id: "seed-1",
      name: "Keluarga Budi Handoko",
      status: "yes",
      guests: 4,
      message: "Insya Allah kami sekeluarga hadir. Selamat ya untuk kedua mempelai!",
      timestamp: "2026-07-13T10:00:00.000Z"
    },
    {
      id: "seed-2",
      name: "Rian Pramana (Teman Kuliah)",
      status: "yes",
      guests: 1,
      message: "Wah selamat bro! Akhirnya melepas masa lajang. Pasti hadir!",
      timestamp: "2026-07-13T12:30:00.000Z"
    },
    {
      id: "seed-3",
      name: "Siti Rahma",
      status: "maybe",
      guests: 2,
      message: "Semoga lancar acaranya. Masih diusahakan hadir dari luar kota.",
      timestamp: "2026-07-13T14:15:00.000Z"
    }
  ] as RSVP[],
  wishes: [
    {
      id: "seed-w1",
      name: "Pak Lek Handoko",
      relation: "Keluarga",
      message: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Amin ya rabbal alamin.",
      timestamp: "2026-07-13T10:05:00.000Z"
    },
    {
      id: "seed-w2",
      name: "Sarah Amanda",
      relation: "Sahabat",
      message: "Happy wedding ya beb! Bahagia selalu sampai kakek nenek. Maaf belum bisa bantu banyak di kepanitiaan, lancar ya!",
      timestamp: "2026-07-13T12:35:00.000Z"
    },
    {
      id: "seed-w3",
      name: "Pak Mulyadi",
      relation: "Rekan Kerja",
      message: "Selamat atas pernikahannya. Semoga dilancarkan semua prosesi acaranya dan sukses membina rumah tangga baru.",
      timestamp: "2026-07-13T14:20:00.000Z"
    }
  ] as Wish[]
};

// Ensure data file exists or seed it
function readData(): typeof SEED_DATA {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(content);
    } else {
      fs.writeFileSync(DATA_FILE, JSON.stringify(SEED_DATA, null, 2));
      return SEED_DATA;
    }
  } catch (error) {
    console.error("Error reading/writing data file:", error);
    return SEED_DATA;
  }
}

function writeData(data: typeof SEED_DATA) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error writing data file:", error);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Proxy route for Google Apps Script Web App Wedding Details API
  app.get("/api/wedding-details", async (req, res) => {
    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbG1NDqbSEMMbmoJWlw2iDYvn3juwyMMCxwlbJsiYhCFnK04vQP6Wcd1V5vQBnmXcmxDg/exec");
      if (!response.ok) {
        throw new Error(`Failed to fetch wedding details: ${response.statusText}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error("Error proxying wedding-details request:", error);
      res.status(500).json({ error: error.message || "Failed to fetch wedding details" });
    }
  });

  // API Endpoints
  app.get("/api/rsvps", (req, res) => {
    const data = readData();
    res.json(data.rsvps);
  });

  app.post("/api/rsvps", async (req, res) => {
    const { name, status, guests, message } = req.body;
    if (!name || !status) {
      return res.status(400).json({ error: "Nama dan Status kehadiran diperlukan" });
    }

    const data = readData();
    const newRSVP: RSVP = {
      id: "rsvp-" + Date.now(),
      name,
      status,
      guests: Number(guests) || 1,
      message: message || "",
      timestamp: new Date().toISOString()
    };

    data.rsvps.unshift(newRSVP); // Prepend new RSVP
    writeData(data);

    // Automatically send RSVP data to the Google Sheets Web App
    try {
      const gscriptUrl = "https://script.google.com/macros/s/AKfycbxncyhEhu8cmyldShIQ0cfebUMlbkCCC1r1z_-tte-cBddwNFRV5sxv5oaxE2suxEwmUA/exec";
      
      let kehadiranIndo = "Hadir";
      if (status === "no") kehadiranIndo = "Tidak Hadir";
      if (status === "maybe") kehadiranIndo = "Tentatif";

      const rsvpGuestsCount = Number(guests) || 1;

      // Lists of all possible field key variations to maximize compatibility
      const nameKeys = [
        "nama", "nama_tamu", "namaTamu", "Nama", "Nama Tamu", "Nama_Tamu", "NamaTamu", "namatamu",
        "name", "Name", "guest_name", "guestName", "Guest Name", "Guest_Name", "GuestName", "guestname",
        "nama_lengkap", "namaLengkap", "Nama Lengkap", "Nama_Lengkap", "NamaLengkap", "namalengkap"
      ];

      const statusKeys = [
        "kehadiran", "Kehadiran", "status", "Status", "status_kehadiran", "statusKehadiran", "Status Kehadiran", "Status_Kehadiran", "StatusKehadiran", "statuskehadiran",
        "konfirmasi", "Konfirmasi", "konfirmasi_kehadiran", "konfirmasiKehadiran", "Konfirmasi Kehadiran", "Konfirmasi_Kehadiran", "KonfirmasiKehadiran", "konfirmasikehadiran",
        "attendance", "Attendance"
      ];

      const guestKeys = [
        "jumlah_tamu", "jumlahtamu", "jumlahTamu", "Jumlah Tamu", "JumlahTamu", "Jumlah_Tamu", "Jumlah_tamu",
        "jmltamu", "jml_tamu", "jmlTamu", "Jml Tamu", "Jml_Tamu", "Jml_tamu",
        "tamu", "Tamu", "jumlah", "Jumlah",
        "jumlah_kehadiran", "jumlahkehadiran", "jumlahKehadiran", "Jumlah Kehadiran", "JumlahKehadiran", "Jumlah_Kehadiran",
        "banyak_tamu", "banyakTamu", "Banyak Tamu", "Banyak_Tamu", "BanyakTamu",
        "orang", "Orang", "jumlah_orang", "jumlahOrang", "Jumlah Orang", "Jumlah_Orang", "JumlahOrang",
        "pax", "Pax", "jumlah_pax", "jumlahPax", "Jumlah Pax", "Jumlah_Pax", "JumlahPax",
        "pax_tamu", "paxTamu", "Pax Tamu", "Pax_Tamu", "PaxTamu",
        "seat", "Seat", "seats", "Seats", "jumlah_seat", "jumlah_seats",
        "total", "Total", "total_tamu", "Total Tamu", "Total_Tamu", "TotalTamu", "totaltamu",
        "qty", "Qty", "count", "Count", "pax_count", "paxCount",
        "guests", "Guests", "number_of_guests", "numberOfGuests", "Number of Guests", "Number_of_Guests", "NumberofGuests",
        "attendance_count", "attendanceCount"
      ];

      const messageKeys = [
        "ucapan", "Ucapan", "pesan", "Pesan", "message", "Message", "catatan", "Catatan",
        "doa", "Doa", "harapan", "Harapan", "ucapan_doa", "ucapanDoa", "Ucapan Doa", "Ucapan_Doa", "UcapanDoa", "ucapandoa",
        "pesan_kesan", "pesanKesan", "Pesan Kesan", "Pesan_Kesan", "PesanKesan", "pesankesan",
        "text", "Text", "body", "Body", "wishes", "Wishes"
      ];

      const sheetKeys = [
        "sheet", "Sheet", "sheetName", "sheet_name", "SheetName", "Sheet_Name", "sheetname",
        "tab", "Tab", "tabName", "tab_name", "TabName", "Tab_Name", "tabname",
        "targetSheet", "target_sheet", "TargetSheet", "Target_Sheet", "targetsheet",
        "sheet_title", "sheetTitle", "Sheet Title", "Sheet_Title", "SheetTitle", "sheettitle",
        "sheet2", "Sheet2", "sheet_space", "Sheet 2"
      ];

      // Build parameters
      const formParams = new URLSearchParams();
      const jsonPayload: Record<string, any> = {
        timestamp: new Date().toISOString()
      };

      // Populate Name keys
      nameKeys.forEach(k => {
        formParams.append(k, name);
        jsonPayload[k] = name;
      });

      // Populate Status/Kehadiran keys (both as English and localized values)
      statusKeys.forEach(k => {
        formParams.append(k, kehadiranIndo);
        jsonPayload[k] = kehadiranIndo;
      });
      // also include raw status "yes" / "no" / "maybe" under status-like keys if not already set
      formParams.append("raw_status", status);
      formParams.append("rawStatus", status);
      jsonPayload["raw_status"] = status;
      jsonPayload["rawStatus"] = status;

      // Populate Guests keys
      guestKeys.forEach(k => {
        formParams.append(k, String(rsvpGuestsCount));
        jsonPayload[k] = rsvpGuestsCount;
      });

      // Populate Message keys
      messageKeys.forEach(k => {
        formParams.append(k, message || "");
        jsonPayload[k] = message || "";
      });

      // Populate Sheet selection keys
      sheetKeys.forEach(k => {
        formParams.append(k, "Sheet2");
        jsonPayload[k] = "Sheet2";
      });

      console.log(`[RSVP Proxy] Attempting multi-style RSVP posting to: ${gscriptUrl}`);
      console.log(`[RSVP Proxy] Payload sample (guests):`, rsvpGuestsCount);

      // We fire three styles in parallel using Promise.allSettled to ensure maximum compatibility:
      // A: POST with Form Url Encoded (Populates e.parameter)
      // B: POST with JSON Body (Populates e.postData.contents)
      // C: GET with query parameters (Very reliable, failsafe against redirect body loss)
      const results = await Promise.allSettled([
        // Style A: Form Url Encoded
        fetch(gscriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formParams.toString(),
          redirect: "follow"
        }).then(async (res) => {
          const bodyText = await res.text();
          return { type: "form-urlencoded", status: res.status, ok: res.ok, body: bodyText };
        }),

        // Style B: JSON Body
        fetch(gscriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(jsonPayload),
          redirect: "follow"
        }).then(async (res) => {
          const bodyText = await res.text();
          return { type: "json", status: res.status, ok: res.ok, body: bodyText };
        }),

        // Style C: GET query string (parameters appended directly to URL)
        fetch(`${gscriptUrl}?${formParams.toString()}`, {
          method: "GET",
          redirect: "follow"
        }).then(async (res) => {
          const bodyText = await res.text();
          return { type: "get-query", status: res.status, ok: res.ok, body: bodyText };
        })
      ]);

      results.forEach((result, index) => {
        let typeStr = index === 0 ? "form-urlencoded" : index === 1 ? "json" : "get-query";
        if (result.status === "fulfilled") {
          const info = result.value;
          console.log(`[RSVP Proxy] Style ${info.type} completed with HTTP ${info.status}. Response: ${info.body.substring(0, 200)}`);
        } else {
          console.error(`[RSVP Proxy] Style ${typeStr} failed:`, result.reason);
        }
      });

    } catch (gError) {
      console.error("[RSVP Proxy] Error inside auto-posting block:", gError);
    }

    res.status(201).json(newRSVP);
  });

  app.get("/api/wishes", (req, res) => {
    const data = readData();
    res.json(data.wishes);
  });

  app.post("/api/wishes", (req, res) => {
    const { name, relation, message } = req.body;
    if (!name || !relation || !message) {
      return res.status(400).json({ error: "Nama, Hubungan, dan Ucapan diperlukan" });
    }

    const data = readData();
    const newWish: Wish = {
      id: "wish-" + Date.now(),
      name,
      relation,
      message,
      timestamp: new Date().toISOString()
    };

    data.wishes.unshift(newWish); // Prepend new wish
    writeData(data);
    res.status(201).json(newWish);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
