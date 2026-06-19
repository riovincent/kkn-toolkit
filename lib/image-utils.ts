export const MAX_IMAGE_MB = 2;

export async function fileToDataUrl(file: File, maxMb?: number): Promise<string> {
  const limit = maxMb ?? MAX_IMAGE_MB;
  if (file.size > limit * 1024 * 1024) {
    throw new Error(
      `Ukuran file ${file.name} melebihi ${limit} MB. Kompres dulu sebelum upload.`
    );
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Gagal baca file"));
    reader.readAsDataURL(file);
  });
}

export function dataUrlSizeKb(dataUrl: string): number {
  if (!dataUrl) return 0;
  const base64 = dataUrl.split(",")[1] ?? "";
  const padding = (base64.match(/=+$/) ?? [""])[0].length;
  return Math.round(((base64.length * 3) / 4 - padding) / 1024);
}
