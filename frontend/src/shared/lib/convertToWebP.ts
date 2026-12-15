const DEFAULT_QUALITY = 0.85;
const DEFAULT_MAX_SIDE = 1600;

/**
 * Конвертирует изображение в WebP, при необходимости уменьшая размер.
 * Если браузер не умеет WebP — возвращает исходный файл.
 */
export async function convertToWebP(
  file: File,
  quality = DEFAULT_QUALITY,
  maxSide = DEFAULT_MAX_SIDE,
): Promise<File> {
  // Если уже WebP — не трогаем
  if (file.type === "image/webp") return file;

  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      try {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url);

            if (!blob || blob.type !== "image/webp") {
              resolve(file);
              return;
            }

            const newName = file.name.replace(/\.[^.]+$/, "") + ".webp";
            resolve(new File([blob], newName, { type: "image/webp" }));
          },
          "image/webp",
          quality,
        );
      } catch {
        URL.revokeObjectURL(url);
        resolve(file);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };

    img.src = url;
  });
}