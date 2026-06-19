"use client";

import { useRef, useState } from "react";
import {
  Download,
  Plus,
  Trash2,
  Upload,
  Users,
  FileSpreadsheet,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CSV_TEMPLATE, type Participant } from "@/lib/sertifikat-types";
import { parseParticipantsCsv } from "@/lib/sertifikat-csv";

type Props = {
  participants: Participant[];
  onChange: (next: Participant[]) => void;
};

export function ParticipantsEditor({ participants, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [showWarnings, setShowWarnings] = useState<string[]>([]);

  const downloadTemplate = () => {
    const blob = new Blob([CSV_TEMPLATE], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "peserta-sertifikat-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsv = async (file: File) => {
    try {
      const text = await file.text();
      const result = parseParticipantsCsv(text);
      if (!result.ok) {
        toast.error("Gagal parse CSV", { description: result.error });
        return;
      }
      onChange(result.participants);
      setShowWarnings(result.warnings);
      toast.success(`${result.participants.length} peserta dimuat`, {
        description: result.warnings.length
          ? `${result.warnings.length} baris dilewati (lihat warning di bawah).`
          : undefined,
      });
    } catch (err) {
      toast.error("Gagal baca file", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    }
  };

  const addRow = () => {
    onChange([
      ...participants,
      {
        nama: "",
        keterangan: "Peserta",
        nomor: String(participants.length + 1).padStart(3, "0"),
      },
    ]);
  };

  const updateRow = (i: number, key: keyof Participant, value: string) => {
    const next = [...participants];
    next[i] = { ...next[i], [key]: value };
    onChange(next);
  };

  const removeRow = (i: number) => {
    onChange(participants.filter((_, idx) => idx !== i));
  };

  const clearAll = () => {
    if (!participants.length) return;
    if (!confirm(`Hapus semua ${participants.length} peserta?`)) return;
    onChange([]);
    setShowWarnings([]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">{participants.length} peserta</span>
          {participants.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs text-muted-foreground hover:text-red-500 ml-2"
            >
              Hapus semua
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={downloadTemplate}>
            <Download className="h-3.5 w-3.5" /> Template CSV
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
          >
            <Upload className="h-3.5 w-3.5" /> Upload CSV
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={addRow}>
            <Plus className="h-3.5 w-3.5" /> Tambah manual
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleCsv(f);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {showWarnings.length > 0 && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-3 text-xs">
          <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-medium mb-1.5">
            <AlertTriangle className="h-3.5 w-3.5" /> {showWarnings.length} warning saat parse
          </div>
          <ul className="space-y-0.5 text-muted-foreground">
            {showWarnings.slice(0, 5).map((w, i) => (
              <li key={i}>· {w}</li>
            ))}
            {showWarnings.length > 5 && (
              <li>... dan {showWarnings.length - 5} lainnya.</li>
            )}
          </ul>
        </div>
      )}

      {participants.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 text-center">
          <FileSpreadsheet className="h-8 w-8 text-muted-foreground/60 mx-auto mb-3" />
          <p className="text-sm font-medium">Belum ada peserta</p>
          <p className="text-xs text-muted-foreground mt-1">
            Download template CSV, isi, lalu upload. Atau tambah manual.
          </p>
          <p className="text-[11px] text-muted-foreground/80 mt-3 font-mono">
            Kolom: nama (wajib), keterangan (opsional)
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="text-left px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground w-12">
                    #
                  </th>
                  <th className="text-left px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Nama
                  </th>
                  <th className="text-left px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Keterangan
                  </th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {participants.map((p, i) => (
                  <tr key={i} className="border-b border-border last:border-b-0">
                    <td className="px-3 py-1.5 text-xs font-mono text-muted-foreground">
                      {i + 1}
                    </td>
                    <td className="px-2 py-1.5">
                      <Input
                        value={p.nama}
                        onChange={(e) => updateRow(i, "nama", e.target.value)}
                        placeholder="Nama lengkap"
                        className="h-8 text-sm border-transparent bg-transparent hover:bg-muted/40 focus-visible:bg-background"
                      />
                    </td>
                    <td className="px-2 py-1.5">
                      <Input
                        value={p.keterangan}
                        onChange={(e) => updateRow(i, "keterangan", e.target.value)}
                        placeholder="Peserta"
                        className="h-8 text-sm border-transparent bg-transparent hover:bg-muted/40 focus-visible:bg-background"
                      />
                    </td>
                    <td className="px-2 py-1.5">
                      <button
                        type="button"
                        onClick={() => removeRow(i)}
                        className="h-7 w-7 rounded-md hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-red-500"
                        aria-label="Hapus peserta"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
