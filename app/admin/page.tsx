import AdminDashboard from "@/components/admin-dashboard";
import { getCities } from "@/lib/data";

export default async function AdminPage() {
  const cities = await getCities();

  return <AdminDashboard initialCities={cities} />;
}
