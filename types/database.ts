export type City = {
  id: string;
  name: string;
  region: string | null;
  latitude: number;
  longitude: number;
  trees_target: number | null;
  waste_target_kg: number | null;
  created_at: string;
};

export type TreeStatus = "planned" | "planted" | "monitored";

export type Tree = {
  id: string;
  city_id: string;
  species: string;
  planted_at: string;
  latitude: number;
  longitude: number;
  status: TreeStatus;
  sponsor_name: string | null;
  created_at: string;
  cities?: {
    name: string;
    region: string | null;
  } | null;
};

export type Cleanup = {
  id: string;
  city_id: string;
  title: string;
  waste_collected_kg: number;
  cleanup_date: string;
  created_at: string;
};
