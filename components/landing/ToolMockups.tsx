import { Check, FileDown, MapPin, Sparkles, Users } from "lucide-react";

const Frame = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-card shadow-xl shadow-black/[0.03] overflow-hidden">
    <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-muted/40">
      <span className="h-2 w-2 rounded-full bg-red-400/70" />
      <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
      <span className="h-2 w-2 rounded-full bg-green-400/70" />
      <span className="ml-3 text-[10px] font-mono text-muted-foreground truncate">{url}</span>
    </div>
    {children}
  </div>
);

export const ProkerMockup = () => (
  <Frame url="kkn-toolkit.app/proker-generator">
    <div className="p-6 space-y-4">
      <div className="text-xs font-mono uppercase tracking-wider text-primary">12 proker match</div>
      {[
        { title: "Penyuluhan Hidroponik Pemula", tag: "Pertanian", time: "2 minggu" },
        { title: "Digitalisasi UMKM via Marketplace", tag: "UMKM", time: "3 minggu" },
        { title: "Bimbel Calistung untuk SD", tag: "Pendidikan", time: "Mingguan" },
      ].map((p, i) => (
        <div
          key={p.title}
          className="rounded-lg border border-border p-4 hover:border-primary/30 transition"
          style={{ opacity: 1 - i * 0.15 }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-medium text-sm">{p.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{p.time}</div>
            </div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {p.tag}
            </span>
          </div>
        </div>
      ))}
      <div className="flex items-center gap-2 pt-2">
        <div className="flex-1 text-xs text-muted-foreground">+ 9 proker lainnya</div>
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-1.5 text-xs">
          <FileDown className="h-3 w-3" /> Export PDF
        </div>
      </div>
    </div>
  </Frame>
);

export const DesaMockup = () => (
  <Frame url="kkn-toolkit.app/desa-profile">
    <div className="p-6 space-y-3">
      <div className="rounded-lg overflow-hidden border border-border">
        <div className="h-24 bg-gradient-to-br from-primary/20 via-accent/15 to-secondary relative">
          <div className="absolute bottom-2 left-3 text-xs font-mono text-foreground/80">desa-makmur.netlify.app</div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" /> Kec. Contoh, Kab. Contoh
          </div>
          <div className="mt-1 font-semibold">Desa Contoh</div>
          <div className="grid grid-cols-3 gap-2 mt-3 text-center">
            {[
              { label: "Penduduk", value: "1.2K" },
              { label: "KK", value: "342" },
              { label: "Luas", value: "4.2 km²" },
            ].map((s) => (
              <div key={s.label} className="rounded border border-border py-2">
                <div className="text-sm font-mono font-semibold">{s.value}</div>
                <div className="text-[10px] text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Output: index.html (87 KB)</span>
        <span className="inline-flex items-center gap-1 text-primary">
          <Check className="h-3 w-3" /> Mobile-ready
        </span>
      </div>
    </div>
  </Frame>
);

export const PosterMockup = () => (
  <Frame url="kkn-toolkit.app/poster-generator">
    <div className="p-6">
      <div className="aspect-[4/5] rounded-lg overflow-hidden bg-gradient-to-br from-primary via-accent to-primary/60 p-6 relative">
        <div className="absolute top-3 right-3 text-[10px] font-mono text-white/70">A4 · 300dpi</div>
        <div className="absolute inset-x-6 top-1/3 text-white">
          <div className="text-[10px] uppercase tracking-widest opacity-80 mb-2">Penyuluhan</div>
          <div className="text-2xl font-bold leading-tight">Cuci Tangan Pakai Sabun</div>
          <div className="mt-3 text-xs opacity-90">Sabtu · 14 Juli · 08.00 WIB</div>
          <div className="text-xs opacity-90">Balai Desa</div>
        </div>
        <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[10px] text-white/80">
          <span>Logo Universitas</span>
          <span>KKN 2026</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-6 gap-1.5">
        {["#2d5016", "#b8860b", "#1d4ed8", "#be123c", "#0891b2", "#7c3aed"].map((c, i) => (
          <div
            key={c}
            className={`aspect-square rounded ${i === 0 ? "ring-2 ring-offset-1 ring-foreground/30" : ""}`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  </Frame>
);

export const SertifikatMockup = () => (
  <Frame url="kkn-toolkit.app/sertifikat-bulk">
    <div className="p-6 space-y-4">
      <div className="rounded-lg border border-dashed border-border p-4">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <Users className="h-3.5 w-3.5" /> peserta.csv · 214 baris
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] font-mono">
          {["Nama", "Peran", "Tanggal"].map((h) => (
            <div key={h} className="text-muted-foreground uppercase tracking-wider">
              {h}
            </div>
          ))}
          {[
            ["Andi Pratama", "Peserta", "14/07"],
            ["Sari Kusuma", "Peserta", "14/07"],
            ["Budi Santoso", "Panitia", "14/07"],
          ].flatMap((row) =>
            row.map((c, i) => (
              <div key={`${row[0]}-${i}`} className="text-foreground/80 truncate">
                {c}
              </div>
            ))
          )}
        </div>
      </div>
      <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Generating...</div>
            <div className="text-xs text-muted-foreground">187 dari 214 sertifikat</div>
          </div>
          <div className="text-primary text-sm font-mono font-semibold">87%</div>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-primary/15 overflow-hidden">
          <div className="h-full bg-primary" style={{ width: "87%" }} />
        </div>
      </div>
      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Sparkles className="h-3 w-3 text-primary" /> Output: sertifikat-kkn.zip
      </div>
    </div>
  </Frame>
);
