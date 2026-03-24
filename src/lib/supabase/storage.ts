import { supabase } from "./client";

// buckets
const BUCKETS = {
  ARTISTS: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_ARTISTS ?? "artist-images",
  SALONS: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_SALONS ?? "salon-images",
  AVATARS: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_AVATARS ?? "avatars",
  OFFERS: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET_OFFERS ?? "offers",
};

/**
 * Get public URL
 */
export function getStorageUrl(
  bucket: string,
  path?: string,
  fallback = ""
) {
  if (!path) return fallback;

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl ?? fallback;
}

/* helpers */
export const storage = {
  artistCover: (path?: string, fallback?: string) =>
    getStorageUrl(BUCKETS.ARTISTS, path, fallback),

  artistAvatar: (path?: string, fallback?: string) =>
    getStorageUrl(BUCKETS.AVATARS, path, fallback),

  salonImage: (path?: string, fallback?: string) =>
    getStorageUrl(BUCKETS.SALONS, path, fallback),

  offerImage: (path?: string, fallback?: string) =>
    getStorageUrl(BUCKETS.OFFERS, path, fallback),
};