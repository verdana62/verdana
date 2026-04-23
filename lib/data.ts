import { supabase } from "@/lib/supabase";
import type { City, Tree, Cleanup } from "@/types/database";

function logReadWarning(table: string, message: string) {
  const missingTable =
    message.includes("Could not find the table") ||
    message.includes(`relation "public.${table}" does not exist`);

  if (missingTable) {
    console.warn(
      `Table Supabase "${table}" introuvable. Exécute supabase/schema.sql puis supabase/seed.sql dans ton projet Supabase.`
    );
    return;
  }

  console.warn(`Erreur Supabase ${table}:`, message);
}

export async function getCities(): Promise<City[]> {
  const { data, error } = await supabase
    .from("cities")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    logReadWarning("cities", error.message);
    return [];
  }

  return (data as City[]) ?? [];
}

export async function getTrees(): Promise<Tree[]> {
  const { data, error } = await supabase
    .from("trees")
    .select(`
      *,
      cities (
        name,
        region
      )
    `)
    .order("planted_at", { ascending: false });

  if (error) {
    logReadWarning("trees", error.message);
    return [];
  }

  return (data as Tree[]) ?? [];
}

export async function getCleanups(): Promise<Cleanup[]> {
  const { data, error } = await supabase
    .from("cleanups")
    .select("*")
    .order("cleanup_date", { ascending: false });

  if (error) {
    logReadWarning("cleanups", error.message);
    return [];
  }

  return (data as Cleanup[]) ?? [];
}
