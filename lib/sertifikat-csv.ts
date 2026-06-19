import Papa from "papaparse";
import { MAX_PARTICIPANTS, type Participant } from "./sertifikat-types";

export type CsvParseResult =
  | { ok: true; participants: Participant[]; warnings: string[] }
  | { ok: false; error: string };

export function parseParticipantsCsv(text: string): CsvParseResult {
  const result = Papa.parse<Record<string, string>>(text.trim(), {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim().toLowerCase(),
  });

  if (result.errors.length > 0) {
    const first = result.errors[0];
    return {
      ok: false,
      error: `Gagal parse CSV: ${first.message}`,
    };
  }

  if (!result.data.length) {
    return { ok: false, error: "CSV kosong — tidak ada baris data." };
  }

  const fields = result.meta.fields?.map((f) => f.toLowerCase()) ?? [];
  if (!fields.includes("nama")) {
    return {
      ok: false,
      error: `Kolom "nama" wajib ada. Kolom terdeteksi: ${fields.join(", ") || "(none)"}.`,
    };
  }

  if (result.data.length > MAX_PARTICIPANTS) {
    return {
      ok: false,
      error: `Batas maksimal ${MAX_PARTICIPANTS} peserta per generate. CSV punya ${result.data.length} baris — pecah jadi beberapa batch.`,
    };
  }

  const warnings: string[] = [];
  const participants: Participant[] = [];

  result.data.forEach((row, i) => {
    const nama = (row.nama ?? "").trim();
    if (!nama) {
      warnings.push(`Baris ${i + 2}: kolom "nama" kosong, dilewati.`);
      return;
    }
    // Accept both "keterangan" (new) and "peran" (backward-compatible)
    const keterangan =
      (row.keterangan ?? row.peran ?? "").trim() || "Peserta";
    participants.push({
      nama,
      keterangan,
      nomor: String(participants.length + 1).padStart(3, "0"),
    });
  });

  if (!participants.length) {
    return { ok: false, error: "Semua baris kosong / tidak valid." };
  }

  return { ok: true, participants, warnings };
}
