"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import type { City, TreeStatus } from "@/types/database";

type Props = {
  initialCities: City[];
};

type SessionState = "loading" | "signed_out" | "signed_in";
type FormKind = "city" | "tree" | "cleanup";

const treeStatuses: TreeStatus[] = ["planned", "planted", "monitored"];

export default function AdminDashboard({ initialCities }: Props) {
  const [sessionState, setSessionState] = useState<SessionState>("loading");
  const [cities, setCities] = useState<City[]>(initialCities);
  const [activeForm, setActiveForm] = useState<FormKind>("city");
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");
  const [submitInfo, setSubmitInfo] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [cityName, setCityName] = useState("");
  const [cityRegion, setCityRegion] = useState("");
  const [cityLatitude, setCityLatitude] = useState("");
  const [cityLongitude, setCityLongitude] = useState("");
  const [cityTreesTarget, setCityTreesTarget] = useState("");
  const [cityWasteTarget, setCityWasteTarget] = useState("");

  const [treeCityId, setTreeCityId] = useState("");
  const [treeSpecies, setTreeSpecies] = useState("");
  const [treePlantedAt, setTreePlantedAt] = useState("");
  const [treeLatitude, setTreeLatitude] = useState("");
  const [treeLongitude, setTreeLongitude] = useState("");
  const [treeStatus, setTreeStatus] = useState<TreeStatus>("planned");
  const [treeSponsorName, setTreeSponsorName] = useState("");

  const [cleanupCityId, setCleanupCityId] = useState("");
  const [cleanupTitle, setCleanupTitle] = useState("");
  const [cleanupWeight, setCleanupWeight] = useState("");
  const [cleanupDate, setCleanupDate] = useState("");

  useEffect(() => {
    async function loadSession() {
      const { data } = await supabase.auth.getSession();
      setSessionState(data.session ? "signed_in" : "signed_out");
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionState(session ? "signed_in" : "signed_out");
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (sessionState !== "signed_in") {
      return;
    }

    refreshCities();
  }, [sessionState]);

  useEffect(() => {
    if (!treeCityId && cities[0]) {
      setTreeCityId(cities[0].id);
    }
    if (!cleanupCityId && cities[0]) {
      setCleanupCityId(cities[0].id);
    }
  }, [cities, treeCityId, cleanupCityId]);

  const sortedCities = useMemo(
    () => [...cities].sort((a, b) => a.name.localeCompare(b.name)),
    [cities]
  );

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");
    setAuthInfo("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setAuthError(error.message);
      return;
    }

    setAuthInfo("Connexion reussie.");
    setPassword("");
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setAuthInfo("Deconnexion reussie.");
    setSubmitInfo("");
    setSubmitError("");
  }

  async function refreshCities() {
    const { data, error } = await supabase.from("cities").select("*").order("name", { ascending: true });
    if (!error && data) {
      setCities(data as City[]);
    }
  }

  async function handleCreateCity(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitInfo("");
    setSubmitError("");

    const { error } = await supabase.from("cities").insert([
      {
        name: cityName,
        region: cityRegion || null,
        latitude: Number(cityLatitude),
        longitude: Number(cityLongitude),
        trees_target: cityTreesTarget ? Number(cityTreesTarget) : 0,
        waste_target_kg: cityWasteTarget ? Number(cityWasteTarget) : 0,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setSubmitError(error.message);
      return;
    }

    setSubmitInfo("Ville ajoutee.");
    setCityName("");
    setCityRegion("");
    setCityLatitude("");
    setCityLongitude("");
    setCityTreesTarget("");
    setCityWasteTarget("");
    await refreshCities();
  }

  async function handleCreateTree(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitInfo("");
    setSubmitError("");

    const { error } = await supabase.from("trees").insert([
      {
        city_id: treeCityId,
        species: treeSpecies,
        planted_at: treePlantedAt,
        latitude: Number(treeLatitude),
        longitude: Number(treeLongitude),
        status: treeStatus,
        sponsor_name: treeSponsorName || null,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setSubmitError(error.message);
      return;
    }

    setSubmitInfo("Arbre ajoute.");
    setTreeSpecies("");
    setTreePlantedAt("");
    setTreeLatitude("");
    setTreeLongitude("");
    setTreeStatus("planned");
    setTreeSponsorName("");
  }

  async function handleCreateCleanup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitInfo("");
    setSubmitError("");

    const { error } = await supabase.from("cleanups").insert([
      {
        city_id: cleanupCityId,
        title: cleanupTitle,
        waste_collected_kg: Number(cleanupWeight),
        cleanup_date: cleanupDate,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setSubmitError(error.message);
      return;
    }

    setSubmitInfo("Operation de nettoyage ajoutee.");
    setCleanupTitle("");
    setCleanupWeight("");
    setCleanupDate("");
  }

  return (
    <main className="admin-page">
      <div className="container admin-shell">
        <div className="admin-hero">
          <h1>Espace Admin</h1>
          <p>Connecte-toi pour ajouter des villes, des arbres et des nettoyages depuis le site.</p>
        </div>

        <section className="admin-card">
          {sessionState !== "signed_in" ? (
            <form className="admin-form" onSubmit={handleSignIn}>
              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>Mot de passe</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </label>
              </div>

              <button className="button primary" type="submit">
                Se connecter
              </button>

              {authInfo ? <p className="admin-success">{authInfo}</p> : null}
              {authError ? <p className="admin-error">{authError}</p> : null}
            </form>
          ) : (
            <div className="admin-panel">
              <div className="admin-toolbar">
                <div className="admin-tabs">
                  <button
                    type="button"
                    className={activeForm === "city" ? "admin-tab is-active" : "admin-tab"}
                    onClick={() => setActiveForm("city")}
                  >
                    Ville
                  </button>
                  <button
                    type="button"
                    className={activeForm === "tree" ? "admin-tab is-active" : "admin-tab"}
                    onClick={() => setActiveForm("tree")}
                  >
                    Arbre
                  </button>
                  <button
                    type="button"
                    className={activeForm === "cleanup" ? "admin-tab is-active" : "admin-tab"}
                    onClick={() => setActiveForm("cleanup")}
                  >
                    Nettoyage
                  </button>
                </div>

                <button type="button" className="button secondary admin-logout" onClick={handleSignOut}>
                  Se deconnecter
                </button>
              </div>

              {activeForm === "city" ? (
                <form className="admin-form" onSubmit={handleCreateCity}>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Nom de la ville</span>
                      <input value={cityName} onChange={(event) => setCityName(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Region</span>
                      <input value={cityRegion} onChange={(event) => setCityRegion(event.target.value)} />
                    </label>

                    <label className="admin-field">
                      <span>Latitude</span>
                      <input value={cityLatitude} onChange={(event) => setCityLatitude(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Longitude</span>
                      <input value={cityLongitude} onChange={(event) => setCityLongitude(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Objectif arbres</span>
                      <input value={cityTreesTarget} onChange={(event) => setCityTreesTarget(event.target.value)} />
                    </label>

                    <label className="admin-field">
                      <span>Objectif dechets (kg)</span>
                      <input value={cityWasteTarget} onChange={(event) => setCityWasteTarget(event.target.value)} />
                    </label>
                  </div>

                  <button className="button primary" type="submit" disabled={isSubmitting}>
                    Ajouter la ville
                  </button>
                </form>
              ) : null}

              {activeForm === "tree" ? (
                <form className="admin-form" onSubmit={handleCreateTree}>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Ville</span>
                      <select value={treeCityId} onChange={(event) => setTreeCityId(event.target.value)} required>
                        {sortedCities.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="admin-field">
                      <span>Espece</span>
                      <input value={treeSpecies} onChange={(event) => setTreeSpecies(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Date de plantation</span>
                      <input
                        type="date"
                        value={treePlantedAt}
                        onChange={(event) => setTreePlantedAt(event.target.value)}
                        required
                      />
                    </label>

                    <label className="admin-field">
                      <span>Latitude</span>
                      <input value={treeLatitude} onChange={(event) => setTreeLatitude(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Longitude</span>
                      <input value={treeLongitude} onChange={(event) => setTreeLongitude(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Statut</span>
                      <select value={treeStatus} onChange={(event) => setTreeStatus(event.target.value as TreeStatus)}>
                        {treeStatuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="admin-field admin-field-full">
                      <span>Prenom du nouveau ne</span>
                      <input
                        value={treeSponsorName}
                        onChange={(event) => setTreeSponsorName(event.target.value)}
                      />
                    </label>
                  </div>

                  <button className="button primary" type="submit" disabled={isSubmitting}>
                    Ajouter l arbre
                  </button>
                </form>
              ) : null}

              {activeForm === "cleanup" ? (
                <form className="admin-form" onSubmit={handleCreateCleanup}>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Ville</span>
                      <select value={cleanupCityId} onChange={(event) => setCleanupCityId(event.target.value)} required>
                        {sortedCities.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="admin-field">
                      <span>Titre</span>
                      <input value={cleanupTitle} onChange={(event) => setCleanupTitle(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Dechets collectes (kg)</span>
                      <input value={cleanupWeight} onChange={(event) => setCleanupWeight(event.target.value)} required />
                    </label>

                    <label className="admin-field">
                      <span>Date</span>
                      <input
                        type="date"
                        value={cleanupDate}
                        onChange={(event) => setCleanupDate(event.target.value)}
                        required
                      />
                    </label>
                  </div>

                  <button className="button primary" type="submit" disabled={isSubmitting}>
                    Ajouter le nettoyage
                  </button>
                </form>
              ) : null}

              {submitInfo ? <p className="admin-success">{submitInfo}</p> : null}
              {submitError ? <p className="admin-error">{submitError}</p> : null}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
