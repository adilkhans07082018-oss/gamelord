export const FALLBACK_IMAGE_DATA_URI =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='426' viewBox='0 0 320 426'%3E%3Crect width='320' height='426' fill='%2318181b'/%3E%3C/svg%3E";

/**
 * Global Edge CDN Image Optimization
 * Converts remote images to ultra-fast, lightweight WebP format (90%+ smaller size)
 * and caches them across Cloudflare's 300+ global edge locations.
 */
export function getOptimizedImageUrl(url: string | null | undefined, width = 320): string {
  if (!url) return FALLBACK_IMAGE_DATA_URI;
  
  // Return local assets or data URLs directly
  if (url.startsWith('/') || url.startsWith('data:')) {
    return url;
  }
  
  // If already proxied, return as-is
  if (url.includes('wsrv.nl')) {
    return url;
  }
  
  // Clean WordPress resize suffix (e.g. -150x150.jpg) to get the original high-resolution master
  const cleanUrl = url.replace(/-\d{2,4}x\d{2,4}(\.[a-zA-Z]+)$/, '$1');

  // Route through Cloudflare-backed Global Image CDN
  return `https://wsrv.nl/?url=${encodeURIComponent(cleanUrl)}&w=${width}&output=webp&q=85`;
}
