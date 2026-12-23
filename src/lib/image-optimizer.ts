/**
 * Browser-side image optimization pipeline (FotoIndia egress lesson).
 * Resizes oversized uploads, preserves aspect ratio, and converts to WebP
 * BEFORE sending bytes to Supabase Storage.
 */

export interface OptimizedImageResult {
  file: File;
  originalSize: number;
  optimizedSize: number;
  width: number;
  height: number;
}

export interface OptimizeOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

export async function optimizeImageToWebP(
  inputFile: File,
  options: OptimizeOptions = {}
): Promise<OptimizedImageResult> {
  const { maxWidth = 1600, maxHeight = 1600, quality = 0.8 } = options;

  // Skip non-raster formats (e.g., SVG) or videos
  if (!inputFile.type.startsWith('image/') || inputFile.type === 'image/svg+xml') {
    return {
      file: inputFile,
      originalSize: inputFile.size,
      optimizedSize: inputFile.size,
      width: 0,
      height: 0,
    };
  }

  const bitmap = await loadImageBitmap(inputFile);
  let targetWidth = bitmap.width;
  let targetHeight = bitmap.height;

  const widthRatio = maxWidth / targetWidth;
  const heightRatio = maxHeight / targetHeight;
  const ratio = Math.min(1, widthRatio, heightRatio);

  targetWidth = Math.round(targetWidth * ratio);
  targetHeight = Math.round(targetHeight * ratio);

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context for image optimization.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/webp', quality)
  );

  if (!blob) {
    throw new Error('Failed to convert image to WebP.');
  }

  const baseName = inputFile.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9-_]/g, '-');
  const fileName = `${baseName}.webp`;
  const optimizedFile = new File([blob], fileName, {
    type: 'image/webp',
    lastModified: Date.now(),
  });

  if (typeof bitmap.close === 'function') {
    bitmap.close();
  }

  return {
    file: optimizedFile,
    originalSize: inputFile.size,
    optimizedSize: optimizedFile.size,
    width: targetWidth,
    height: targetHeight,
  };
}

async function loadImageBitmap(file: File): Promise<ImageBitmap> {
  return createImageBitmap(file);
}
