"use client";

import {
  MAX_PARTICIPANTS,
  PARTICIPANTS_WARNING_THRESHOLD,
  type Participant,
} from "@/lib/sertifikat-types";
import { ParticipantsEditor } from "./ParticipantsEditor";

type Props = {
  participants: Participant[];
  onChange: (next: Participant[]) => void;
};

export function Step3Csv({ participants, onChange }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Daftar Peserta
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Download template CSV, isi nama & keterangan, lalu upload. Atau tambah manual
          satu per satu.
        </p>
      </div>

      {participants.length > MAX_PARTICIPANTS && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/[0.06] p-3 text-xs">
          <div className="text-red-700 dark:text-red-400 font-medium">
            Melebihi batas {MAX_PARTICIPANTS} peserta
          </div>
          <p className="text-muted-foreground mt-1">
            Pecah daftar jadi beberapa batch &le; {MAX_PARTICIPANTS} sebelum generate.
          </p>
        </div>
      )}

      {participants.length > PARTICIPANTS_WARNING_THRESHOLD &&
        participants.length <= MAX_PARTICIPANTS && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-3 text-xs">
            <div className="text-amber-700 dark:text-amber-400 font-medium">
              Daftar &gt;{PARTICIPANTS_WARNING_THRESHOLD} peserta
            </div>
            <p className="text-muted-foreground mt-1">
              Proses generate bisa makan 1–2 menit. Browser akan terasa lambat selama itu.
              Pastikan tab gak ditutup sampai selesai.
            </p>
          </div>
        )}

      <ParticipantsEditor participants={participants} onChange={onChange} />
    </div>
  );
}
