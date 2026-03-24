import { supabase } from "./client";

/* ================= ARTISTS ================= */
export async function fetchArtists() {
  const { data, error } = await supabase
    .from("artists")
    .select("*, services(*), reviews(*)")
    .order("rating", { ascending: false });

  if (error) {
    console.error("fetchArtists error:", error.message);
    throw error;
  }

  return data ?? [];
}

/* ================= SALONS ================= */
export async function fetchSalons() {
  const { data, error } = await supabase
    .from("salons")
    .select("*, services(*), reviews(*)")
    .order("rating", { ascending: false });

  if (error) {
    console.error("fetchSalons error:", error.message);
    throw error;
  }

  return data ?? [];
}

/* ================= OFFERS ================= */
export async function fetchOffers() {
  const { data, error } = await supabase
    .from("offers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("fetchOffers error:", error.message);
    throw error;
  }

  return data ?? [];
}

/* ================= BOOKINGS ================= */
export async function createBooking(booking: {
  provider_id: string;
  provider_type: "artist" | "salon";
  service_id: string;
  date: string;
  time: string;
  address?: string;
  notes?: string;
  total: number;
}) {
  const { data, error } = await supabase
    .from("bookings")
    .insert(booking)
    .select()
    .single();

  if (error) {
    console.error("createBooking error:", error.message);
    throw error;
  }

  return data;
}