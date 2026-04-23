"use client";

import { useEffect, useRef, useState } from "react";
import MapView from "@/components/map/map-view";
import ThemeToggle from "@/components/theme-toggle";
import type { City, Cleanup, Tree } from "@/types/database";

type Language = "tr" | "fr" | "en";

type Props = {
  cities: City[];
  trees: Tree[];
  cleanups: Cleanup[];
};

const copy = {
  tr: {
    slogan: "Dik, temizle, koru",
    missionNav: "Misyon",
    actionsNav: "Faaliyetler",
    mapNav: "Harita",
    heroTitle: "Dikilen agaclarin ve faaliyet sehirlerinin haritasi",
    heroBody:
      "Bu baslangic projesi, kurulusunun web sitesini Next.js, Supabase ve etkilesimli bir dikim haritasi ile gelistirmen icin temiz bir temel sunar.",
    viewMap: "Haritayi gor",
    trackedTrees: "takip edilen agac",
    activeCities: "aktif sehir",
    collectedWaste: "toplanan atik",
    missionTitle: "Misyon",
    missionBody:
      "Faaliyet alanlarini takip etmek, dikimleri olcmek, ilgili sehirleri gorsellestirmek ve ormanlardaki temizlik calismalarini on plana cikarmak.",
    plant: "Dikim",
    plantBody: "Her agacin bir turu, tarihi, durumu, cografi konumu ve bir yeni dogan ismi bulunur.",
    clean: "Temizlik",
    cleanBody: "Toplama calismalari, sehir bazinda toplanan atik miktarini kaydedebilir.",
    show: "Gorsellestirme",
    showBody: "Harita, faaliyet sehirlerini ve dikilen agaclari gosterir.",
    mapTitle: "Faaliyet Haritasi",
    mapBody:
      "Buyuk noktalar faaliyet sehirlerini gosterir. Kucuk noktalar ise bu alanlarda dikilen agaclari temsil eder.",
    region: "Bolge",
    target: "Hedef",
    wasteTarget: "Atik hedefi",
    city: "Sehir",
    treesUnit: "agac",
    recentActions: "Son Faaliyetler",
    date: "Tarih",
    wasteCollected: "Toplanan atik",
    language: "Dil",
    loadingMap: "Harita yukleniyor...",
    cityUnknown: "Bilinmiyor",
    status: "Durum",
    plantedOn: "Dikim tarihi",
    sponsor: "Yeni dogan adi",
  },
  fr: {
    slogan: "Planter, nettoyer, proteger",
    missionNav: "Mission",
    actionsNav: "Actions",
    mapNav: "Carte",
    heroTitle: "Carte des arbres plantes et des villes d intervention",
    heroBody:
      "Ce projet de depart fournit une base propre pour developper le site de ton organisation avec Next.js, Supabase et une carte interactive ou chaque arbre peut porter le prenom d un nouveau ne.",
    viewMap: "Voir la carte",
    trackedTrees: "arbres suivis",
    activeCities: "villes actives",
    collectedWaste: "dechets ramasses",
    missionTitle: "Mission",
    missionBody:
      "Suivre les zones d action, mesurer les plantations, visualiser les villes concernees et valoriser les operations de nettoyage dans les forets.",
    plant: "Planter",
    plantBody: "Chaque arbre possede une espece, une date, un statut, une position geographique et le prenom d un nouveau ne.",
    clean: "Nettoyer",
    cleanBody: "Les operations de collecte peuvent enregistrer les kilos de dechets par ville.",
    show: "Afficher",
    showBody: "La carte permet de montrer les villes d implantation et les arbres plantes.",
    mapTitle: "Carte des implantations",
    mapBody:
      "Les gros points representent les villes d intervention. Les petits points representent les arbres plantes dans ces zones.",
    region: "Region",
    target: "Objectif",
    wasteTarget: "Objectif dechets",
    city: "Ville",
    treesUnit: "arbres",
    recentActions: "Actions recentes",
    date: "Date",
    wasteCollected: "Dechets collectes",
    language: "Langue",
    loadingMap: "Chargement de la carte...",
    cityUnknown: "Inconnue",
    status: "Statut",
    plantedOn: "Plante le",
    sponsor: "Prenom du nouveau ne",
  },
  en: {
    slogan: "Plant, clean, protect",
    missionNav: "Mission",
    actionsNav: "Actions",
    mapNav: "Map",
    heroTitle: "Map of planted trees and activity cities",
    heroBody:
      "This starter gives you a clean base to build your organization website with Next.js, Supabase, and an interactive planting map where each tree can carry a newborn s name.",
    viewMap: "View map",
    trackedTrees: "tracked trees",
    activeCities: "active cities",
    collectedWaste: "waste collected",
    missionTitle: "Mission",
    missionBody:
      "Track activity areas, measure plantings, visualize the cities involved, and highlight forest cleanup operations.",
    plant: "Plant",
    plantBody: "Each tree has a species, date, status, geographic position, and a newborn name.",
    clean: "Clean",
    cleanBody: "Cleanup operations can record kilograms of waste by city.",
    show: "Show",
    showBody: "The map displays activity cities and planted trees.",
    mapTitle: "Activity Map",
    mapBody:
      "Large markers represent activity cities. Small markers represent trees planted in those areas.",
    region: "Region",
    target: "Target",
    wasteTarget: "Waste target",
    city: "City",
    treesUnit: "trees",
    recentActions: "Recent Actions",
    date: "Date",
    wasteCollected: "Waste collected",
    language: "Language",
    loadingMap: "Loading map...",
    cityUnknown: "Unknown",
    status: "Status",
    plantedOn: "Planted on",
    sponsor: "Newborn name",
  },
} as const;

const dateLocales: Record<Language, string> = {
  tr: "tr-TR",
  fr: "fr-FR",
  en: "en-US",
};

export default function HomePageContent({ cities, trees, cleanups }: Props) {
  const [language, setLanguage] = useState<Language>("fr");
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement | null>(null);

  const languages: Array<{ value: Language; short: string; label: string }> = [
    { value: "tr", short: "TR", label: "TR" },
    { value: "fr", short: "FR", label: "FR" },
    { value: "en", short: "GB", label: "EN" },
  ];

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("verdana-language");
    const nextLanguage: Language =
      savedLanguage === "fr" || savedLanguage === "en" || savedLanguage === "tr"
        ? savedLanguage
        : "fr";

    setLanguage(nextLanguage);
    document.documentElement.lang = nextLanguage;
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsLanguageOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleLanguageChange(nextLanguage: Language) {
    setLanguage(nextLanguage);
    document.documentElement.lang = nextLanguage;
    window.localStorage.setItem("verdana-language", nextLanguage);
    setIsLanguageOpen(false);
  }

  const t = copy[language];
  const currentLanguage = languages.find((item) => item.value === language) ?? languages[0];
  const plantedCount = trees.filter(
    (tree) => tree.status === "planted" || tree.status === "monitored"
  ).length;
  const cleanupWeight = cleanups.reduce(
    (total, cleanup) => total + Number(cleanup.waste_collected_kg || 0),
    0
  );

  return (
    <main>
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <img src="/logo-verdana.svg" alt="Logo Verdana" className="brand-logo-wide" />
            <div className="brand-copy">
              <strong className="brand-title">VERDANA</strong>
              <span>{t.slogan}</span>
            </div>
          </div>

          <div className="header-actions">
            <nav className="nav">
              <a href="#mission">{t.missionNav}</a>
              <a href="#actions">{t.actionsNav}</a>
              <a href="#carte">{t.mapNav}</a>
            </nav>

            <div className="language-menu" ref={languageMenuRef}>
              <button
                type="button"
                className="language-trigger"
                onClick={() => setIsLanguageOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={isLanguageOpen}
                aria-label={t.language}
              >
                <span className="language-trigger-code">{currentLanguage.short}</span>
                <span className="language-trigger-value">{currentLanguage.label}</span>
                <span className="language-trigger-caret" aria-hidden="true">
                  ▾
                </span>
              </button>

              {isLanguageOpen ? (
                <div className="language-dropdown" role="listbox" aria-label={t.language}>
                  {languages.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      className={item.value === language ? "language-option is-active" : "language-option"}
                      onClick={() => handleLanguageChange(item.value)}
                      role="option"
                      aria-selected={item.value === language}
                    >
                      <span className="language-option-code">{item.short}</span>
                      <span className="language-option-label">{item.label}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <ThemeToggle language={language} />
          </div>
        </div>
      </header>

      <section className="container hero">
        <div className="card">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroBody}</p>

          <div className="actions">
            <a className="button primary" href="#carte">
              {t.viewMap}
            </a>
          </div>

          <div className="kpi-row" style={{ marginTop: "1.5rem" }}>
            <div className="stat-box">
              <p className="stat-value">{plantedCount}</p>
              <p>{t.trackedTrees}</p>
            </div>
            <div className="stat-box">
              <p className="stat-value">{cities.length}</p>
              <p>{t.activeCities}</p>
            </div>
            <div className="stat-box">
              <p className="stat-value">{cleanupWeight} kg</p>
              <p>{t.collectedWaste}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="section">
        <div className="container">
          <h2 className="section-title">{t.missionTitle}</h2>
          <p>{t.missionBody}</p>

          <div className="features-grid">
            <div className="panel">
              <h3>{t.plant}</h3>
              <p>{t.plantBody}</p>
            </div>
            <div className="panel">
              <h3>{t.clean}</h3>
              <p>{t.cleanBody}</p>
            </div>
            <div className="panel">
              <h3>{t.show}</h3>
              <p>{t.showBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="carte" className="section">
        <div className="container map-section">
          <div className="map-section-copy">
            <h2 className="section-title">{t.mapTitle}</h2>
            <p>{t.mapBody}</p>
          </div>

          <div className="map-shell">
            <MapView
              cities={cities}
              trees={trees}
              language={language}
              labels={{
                loading: t.loadingMap,
                region: t.region,
                target: t.target,
                wasteTarget: t.wasteTarget,
                city: t.city,
                cityUnknown: t.cityUnknown,
                status: t.status,
                plantedOn: t.plantedOn,
                sponsor: t.sponsor,
                treesUnit: t.treesUnit,
              }}
            />
          </div>
        </div>
      </section>

      <section id="actions" className="section">
        <div className="container">
          <h2 className="section-title">{t.recentActions}</h2>
          <div className="features-grid">
            {cleanups.slice(0, 3).map((cleanup) => (
              <div className="panel" key={cleanup.id}>
                <h3>{cleanup.title}</h3>
                <p>
                  {t.date}: {new Date(cleanup.cleanup_date).toLocaleDateString(dateLocales[language])}
                  <br />
                  {t.wasteCollected}: {cleanup.waste_collected_kg} kg
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
