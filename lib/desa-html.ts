import type { DesaData } from "./desa-schema";

const esc = (s: string): string =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const escAttr = esc;
const escMultiline = (s: string): string => esc(s).replace(/\r?\n/g, "<br>");

const fullLocation = (d: DesaData): string =>
  [d.subDistrict, d.district, d.province].filter(Boolean).join(", ");

const hasAny = (...vals: string[]) => vals.some((v) => v.trim().length > 0);

export function generateDesaHtml(d: DesaData): string {
  const title = `${d.name || "Profil Desa"}${
    d.subDistrict ? ` - ${d.subDistrict}` : ""
  }`;

  const metaDesc = [
    d.slogan,
    `Website resmi profil ${d.name || "desa"}.`,
    fullLocation(d),
  ]
    .filter(Boolean)
    .join(" ")
    .slice(0, 158);

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${escAttr(metaDesc)}">
<meta property="og:title" content="${escAttr(title)}">
<meta property="og:description" content="${escAttr(metaDesc)}">
<meta property="og:type" content="website">
${d.cover ? `<meta property="og:image" content="${escAttr(d.cover)}">` : ""}
<meta name="theme-color" content="#2d5016">
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${generateCss()}</style>
</head>
<body>
<header class="nav">
  <div class="container nav-inner">
    <a href="#top" class="brand">
      ${
        d.logo
          ? `<img src="${escAttr(d.logo)}" alt="Logo ${escAttr(d.name)}" class="brand-logo">`
          : `<span class="brand-dot"></span>`
      }
      <span>${esc(d.name || "Desa")}</span>
    </a>
    <nav class="nav-links">${buildNavItems(d)}</nav>
    <button class="nav-toggle" aria-label="Buka menu" onclick="document.body.classList.toggle('nav-open')">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
  </div>
</header>

<main id="top">
  ${buildHero(d)}
  ${buildTentang(d)}
  ${buildDemografi(d)}
  ${buildPotensi(d)}
  ${buildPemerintahan(d)}
  ${buildGallery(d)}
</main>

${buildFooter(d)}

<div class="credit">Dibuat dengan KKN Toolkit &middot; kkn-toolkit.app</div>

<script>
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href').slice(1);
    const el=document.getElementById(id);
    if(el){e.preventDefault();
      const y=el.getBoundingClientRect().top+window.scrollY-72;
      window.scrollTo({top:y,behavior:'smooth'});
      document.body.classList.remove('nav-open');
    }
  });
});
document.querySelectorAll('.gallery img').forEach(img=>{
  img.addEventListener('click',()=>{
    const lb=document.createElement('div');
    lb.className='lightbox';
    lb.innerHTML='<img src="'+img.src+'" alt=""><button class="lb-close" aria-label="Tutup">&times;</button>';
    lb.addEventListener('click',()=>lb.remove());
    document.body.appendChild(lb);
  });
});
</script>
</body>
</html>`;
}

function buildNavItems(d: DesaData): string {
  const items: [string, string][] = [["tentang", "Tentang"]];
  if (hasAny(d.population, d.male, d.female, d.households, d.area)) {
    items.push(["demografi", "Demografi"]);
  }
  if (d.potensi.length > 0) items.push(["potensi", "Potensi"]);
  if (d.headName) items.push(["pemerintahan", "Pemerintahan"]);
  if (d.gallery.length > 0) items.push(["galeri", "Galeri"]);
  items.push(["kontak", "Kontak"]);
  return items.map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join("");
}

function buildHero(d: DesaData): string {
  const loc = fullLocation(d);
  return `
<section class="hero">
  <div class="hero-bg">${
    d.cover
      ? `<img src="${escAttr(d.cover)}" alt="">`
      : `<div class="hero-gradient"></div>`
  }</div>
  <div class="container hero-content">
    ${loc ? `<div class="hero-loc">${esc(loc)}</div>` : ""}
    <h1>${esc(d.name || "Desa")}</h1>
    ${
      d.slogan
        ? `<p class="hero-slogan">&ldquo;${esc(d.slogan)}&rdquo;</p>`
        : ""
    }
    ${
      d.foundedYear
        ? `<div class="hero-founded">Berdiri sejak <strong>${esc(d.foundedYear)}</strong></div>`
        : ""
    }
    <a href="#tentang" class="hero-cta">
      Pelajari lebih lanjut
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
    </a>
  </div>
</section>`;
}

function buildTentang(d: DesaData): string {
  if (!d.about && !d.foundedYear) {
    // Always render a tentang section anchor; minimal content if empty
    return `
<section id="tentang" class="section">
  <div class="container">
    <div class="section-eyebrow">Tentang</div>
    <h2>Tentang ${esc(d.name || "Desa")}</h2>
    <p class="lead">Profil desa ini sedang dilengkapi.</p>
  </div>
</section>`;
  }
  return `
<section id="tentang" class="section">
  <div class="container">
    <div class="section-eyebrow">Tentang</div>
    <h2>Tentang ${esc(d.name || "Desa")}</h2>
    ${d.about ? `<div class="prose">${escMultiline(d.about)}</div>` : ""}
  </div>
</section>`;
}

function buildDemografi(d: DesaData): string {
  if (
    !hasAny(d.population, d.male, d.female, d.households, d.area) &&
    !hasAny(d.borderNorth, d.borderSouth, d.borderEast, d.borderWest)
  ) {
    return "";
  }

  const stats: [string, string][] = [];
  if (d.population) stats.push(["Penduduk", d.population]);
  if (d.households) stats.push(["Kepala Keluarga", d.households]);
  if (d.male) stats.push(["Laki-laki", d.male]);
  if (d.female) stats.push(["Perempuan", d.female]);
  if (d.area) stats.push(["Luas Wilayah", d.area]);

  const borders: [string, string][] = [];
  if (d.borderNorth) borders.push(["Utara", d.borderNorth]);
  if (d.borderSouth) borders.push(["Selatan", d.borderSouth]);
  if (d.borderEast) borders.push(["Timur", d.borderEast]);
  if (d.borderWest) borders.push(["Barat", d.borderWest]);

  return `
<section id="demografi" class="section section-alt">
  <div class="container">
    <div class="section-eyebrow">Demografi & Geografi</div>
    <h2>Data ${esc(d.name || "Desa")}</h2>
    ${
      stats.length
        ? `<div class="stat-grid">
      ${stats
        .map(
          ([label, val]) => `<div class="stat">
        <div class="stat-value">${esc(val)}</div>
        <div class="stat-label">${esc(label)}</div>
      </div>`
        )
        .join("")}
    </div>`
        : ""
    }
    ${
      borders.length
        ? `<div class="borders">
      <div class="borders-title">Batas Wilayah</div>
      <div class="borders-grid">
        ${borders
          .map(
            ([k, v]) => `<div class="border-row">
          <span class="border-label">${esc(k)}</span>
          <span class="border-value">${esc(v)}</span>
        </div>`
          )
          .join("")}
      </div>
    </div>`
        : ""
    }
  </div>
</section>`;
}

function buildPotensi(d: DesaData): string {
  const items = d.potensi.filter((p) => p.nama.trim());
  if (!items.length) return "";

  return `
<section id="potensi" class="section">
  <div class="container">
    <div class="section-eyebrow">Potensi Desa</div>
    <h2>Yang Membanggakan dari ${esc(d.name || "Desa Kami")}</h2>
    <div class="potensi-grid">
      ${items
        .map(
          (p) => `<div class="potensi-card">
        ${
          p.kategori
            ? `<div class="potensi-kategori">${esc(p.kategori)}</div>`
            : ""
        }
        <div class="potensi-nama">${esc(p.nama)}</div>
        ${
          p.deskripsi
            ? `<p class="potensi-desc">${escMultiline(p.deskripsi)}</p>`
            : ""
        }
      </div>`
        )
        .join("")}
    </div>
  </div>
</section>`;
}

function buildPemerintahan(d: DesaData): string {
  if (!d.headName) return "";
  return `
<section id="pemerintahan" class="section section-alt">
  <div class="container">
    <div class="section-eyebrow">Pemerintahan</div>
    <h2>Kepala Desa</h2>
    <div class="gov-card">
      <div class="gov-role">KEPALA DESA</div>
      <div class="gov-name">${esc(d.headName)}</div>
      ${d.headPeriod ? `<div class="gov-period">Masa Jabatan ${esc(d.headPeriod)}</div>` : ""}
    </div>
  </div>
</section>`;
}

function buildGallery(d: DesaData): string {
  if (!d.gallery.length) return "";
  const imgs = d.gallery
    .map(
      (src, i) =>
        `<img src="${escAttr(src)}" alt="Foto ${i + 1}" loading="lazy">`
    )
    .join("");
  return `
<section id="galeri" class="section">
  <div class="container">
    <div class="section-eyebrow">Galeri</div>
    <h2>Potret ${esc(d.name || "Desa")}</h2>
    <div class="gallery">${imgs}</div>
  </div>
</section>`;
}

function buildFooter(d: DesaData): string {
  const contactRows: [string, string][] = [];
  if (d.officeAddress) contactRows.push(["Alamat Kantor", d.officeAddress]);
  if (d.phone) contactRows.push(["Telepon", d.phone]);
  if (d.email) contactRows.push(["Email", d.email]);
  if (d.postalCode) contactRows.push(["Kode Pos", d.postalCode]);

  const sosmed: string[] = [];
  if (d.instagram) sosmed.push(`Instagram: ${d.instagram}`);
  if (d.facebook) sosmed.push(`Facebook: ${d.facebook}`);

  return `
<footer id="kontak" class="footer">
  <div class="container footer-inner">
    <div>
      <div class="footer-brand">
        ${
          d.logo
            ? `<img src="${escAttr(d.logo)}" alt="" class="brand-logo">`
            : `<span class="brand-dot"></span>`
        }
        <span>${esc(d.name || "Desa")}</span>
      </div>
      ${
        d.slogan
          ? `<p class="footer-slogan">&ldquo;${esc(d.slogan)}&rdquo;</p>`
          : ""
      }
    </div>
    ${
      contactRows.length
        ? `<div class="footer-contact">
      <div class="footer-section-title">Kontak</div>
      ${contactRows
        .map(
          ([k, v]) => `<div class="footer-row">
        <span class="footer-row-label">${esc(k)}</span>
        <span class="footer-row-value">${escMultiline(v)}</span>
      </div>`
        )
        .join("")}
    </div>`
        : ""
    }
    ${
      sosmed.length
        ? `<div class="footer-social">
      <div class="footer-section-title">Sosial Media</div>
      ${sosmed.map((s) => `<div class="footer-social-item">${esc(s)}</div>`).join("")}
    </div>`
        : ""
    }
  </div>
</footer>`;
}

function generateCss(): string {
  return `
:root{
  --primary:#2d5016;
  --secondary:#6b9080;
  --bg:#f0f4ef;
  --surface:#ffffff;
  --text:#1a201a;
  --text-soft:#3a4538;
  --muted:#6b756a;
  --border:#d5ddd1;
  --primary-dark:#1a3009;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:'Inter',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);line-height:1.65;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
.container{max-width:1100px;margin:0 auto;padding:0 28px}

/* Nav */
.nav{position:sticky;top:0;z-index:50;background:rgba(240,244,239,.85);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid var(--border)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:72px}
.brand{display:flex;align-items:center;gap:12px;font-family:'Playfair Display',serif;font-weight:700;font-size:20px;letter-spacing:-.01em;color:var(--primary)}
.brand-logo{height:36px;width:36px;border-radius:8px;object-fit:cover}
.brand-dot{height:10px;width:10px;border-radius:50%;background:var(--primary)}
.nav-links{display:flex;align-items:center;gap:6px}
.nav-links a{padding:9px 15px;border-radius:8px;color:var(--text-soft);font-weight:500;font-size:14.5px;transition:.2s}
.nav-links a:hover{color:var(--primary);background:rgba(45,80,22,.06)}
.nav-toggle{display:none;background:none;border:none;cursor:pointer;color:var(--primary);padding:8px}
@media(max-width:780px){
  .nav-toggle{display:flex}
  .nav-links{display:none;position:absolute;top:72px;left:0;right:0;flex-direction:column;background:var(--surface);border-bottom:1px solid var(--border);padding:10px 18px;gap:0}
  body.nav-open .nav-links{display:flex}
  .nav-links a{padding:14px;width:100%;border-radius:0;border-bottom:1px solid var(--border)}
  .nav-links a:last-child{border-bottom:none}
}

/* Hero */
.hero{position:relative;min-height:560px;display:flex;align-items:flex-end;overflow:hidden}
.hero-bg{position:absolute;inset:0;z-index:0}
.hero-bg img{width:100%;height:100%;object-fit:cover}
.hero-bg::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(26,48,9,.85),rgba(26,48,9,.3) 60%,rgba(26,48,9,.15))}
.hero-gradient{width:100%;height:100%;background:linear-gradient(135deg,var(--primary),var(--secondary) 70%,#9bb8a4)}
.hero-content{position:relative;z-index:1;color:#fff;padding:96px 28px}
.hero-loc{font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;opacity:.9;margin-bottom:18px}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(3rem,7vw,5.5rem);font-weight:700;letter-spacing:-.025em;line-height:1.0;margin:0 0 20px;text-wrap:balance}
.hero-slogan{font-family:'Playfair Display',serif;font-style:italic;font-size:clamp(1.15rem,2.2vw,1.5rem);max-width:580px;opacity:.95;margin:0 0 24px;line-height:1.45;font-weight:500}
.hero-founded{font-size:14px;opacity:.85;margin-bottom:32px;letter-spacing:.02em}
.hero-founded strong{font-weight:600}
.hero-cta{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);color:#fff;padding:13px 24px;border-radius:10px;font-weight:500;font-size:14.5px;backdrop-filter:blur(8px);transition:.2s}
.hero-cta:hover{background:rgba(255,255,255,.22);transform:translateY(-1px)}

/* Sections */
.section{padding:96px 0}
.section-alt{background:var(--surface);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.section-eyebrow{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.18em;color:var(--secondary);margin-bottom:14px}
.section h2{font-family:'Playfair Display',serif;font-size:clamp(2rem,4vw,2.75rem);font-weight:700;letter-spacing:-.018em;margin:0 0 36px;line-height:1.15;color:var(--primary)}
.prose{font-size:17px;line-height:1.8;color:var(--text-soft);max-width:760px;white-space:pre-line}
.lead{font-size:17px;color:var(--muted);font-style:italic}

/* Demografi */
.stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:36px}
.stat{background:var(--bg);border:1px solid var(--border);border-radius:16px;padding:32px 24px;text-align:center;transition:.2s}
.stat:hover{transform:translateY(-2px);border-color:var(--secondary)}
.stat-value{font-family:'Playfair Display',serif;font-size:clamp(2rem,4vw,2.5rem);font-weight:700;color:var(--primary);letter-spacing:-.02em;line-height:1}
.stat-label{margin-top:10px;font-size:13.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;font-weight:500}

.borders{background:var(--bg);border:1px solid var(--border);border-radius:16px;padding:28px 32px}
.borders-title{font-family:'Playfair Display',serif;font-size:1.25rem;font-weight:600;color:var(--primary);margin-bottom:18px}
.borders-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.border-row{display:grid;grid-template-columns:80px 1fr;gap:14px;padding:10px 0;border-bottom:1px solid var(--border)}
.border-row:last-child{border-bottom:none}
.border-label{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--secondary);padding-top:3px}
.border-value{font-weight:500;color:var(--text)}

/* Potensi */
.potensi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}
.potensi-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;transition:.25s}
.potensi-card:hover{transform:translateY(-3px);border-color:var(--secondary);box-shadow:0 12px 28px rgba(45,80,22,.08)}
.potensi-kategori{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;background:rgba(107,144,128,.14);color:var(--secondary);padding:5px 12px;border-radius:99px;margin-bottom:14px}
.potensi-nama{font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:600;color:var(--primary);margin-bottom:10px;line-height:1.25}
.potensi-desc{margin:0;font-size:15px;color:var(--text-soft);line-height:1.65}

/* Pemerintahan */
.gov-card{background:linear-gradient(135deg,var(--primary),var(--secondary));color:#fff;padding:48px 56px;border-radius:20px;max-width:560px;box-shadow:0 16px 40px rgba(45,80,22,.18)}
.gov-card .gov-role{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.18em;opacity:.85;margin-bottom:12px}
.gov-card .gov-name{font-family:'Playfair Display',serif;font-size:2rem;font-weight:700;letter-spacing:-.015em;line-height:1.15}
.gov-card .gov-period{margin-top:10px;font-size:15px;opacity:.92;font-weight:500}

/* Gallery */
.gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.gallery img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;cursor:pointer;transition:.3s}
.gallery img:hover{transform:scale(1.02);box-shadow:0 12px 28px rgba(45,80,22,.18)}
.lightbox{position:fixed;inset:0;background:rgba(26,48,9,.94);z-index:100;display:flex;align-items:center;justify-content:center;padding:32px;cursor:zoom-out}
.lightbox img{max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.lb-close{position:absolute;top:24px;right:24px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3);color:#fff;height:44px;width:44px;border-radius:50%;font-size:24px;cursor:pointer;display:flex;align-items:center;justify-content:center}

/* Footer */
.footer{background:var(--primary);color:#e7ede5;padding:64px 0 40px}
.footer-inner{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:44px}
.footer-brand{display:flex;align-items:center;gap:12px;font-family:'Playfair Display',serif;font-weight:700;font-size:20px;color:#fff}
.footer-brand .brand-dot{background:#fff}
.footer-slogan{margin:14px 0 0;font-style:italic;opacity:.85;max-width:300px;line-height:1.5}
.footer-section-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:rgba(255,255,255,.7);margin-bottom:16px}
.footer-contact,.footer-social{display:flex;flex-direction:column;gap:14px}
.footer-row{display:flex;flex-direction:column;gap:3px}
.footer-row-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.12em;opacity:.65}
.footer-row-value{font-weight:500}
.footer-social-item{opacity:.88}

.credit{text-align:center;font-size:12px;color:var(--muted);padding:24px 16px;background:var(--surface);border-top:1px solid var(--border)}

@media(max-width:640px){
  .section{padding:64px 0}
  .section h2{margin-bottom:28px}
  .hero{min-height:480px}
  .hero-content{padding:64px 24px}
  .gov-card{padding:36px 32px}
  .border-row{grid-template-columns:70px 1fr}
}
`;
}
