// @jsx runtime automatic
import { useState } from "react";
import { useLocale } from "../i18n/locale-context";

/** Global Demo-Banner für TOUR-01A.
 *  Erscheint bei aktivem Demo-Modus auf /profil und /search.
 *  Erschein NICHT auf / (Startseite).
 *  Kompaktes, schwebendes Indikator-Design, einblenkbar.
 *  Bleibt im Viewport, auch beim Scrollen.
 *  Einklappbar: [−] = ausgeklappt, [+] = eingeschlagen.
 *  Zustands-speicherung und Reload-Erhalt.
 *  DE/EN über useLocale()/messages integriert.
 *  Sicherer Exit via window.location.replace("/").
 *  Excludes authentifizierte Benutzer und Startseite.
 */
export function DemoBanner() {
  const { messages } = useLocale();

  // State für Einklappzustand; gespeicherten Zustand ohne JSON.parse-Fehler lesen.
  const [expanded, setExpanded] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.localStorage.getItem("tour-01a-banner-expanded") !== "false";
  });

  const toggleExpanded = () => {
    const next = !expanded;
    setExpanded(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("tour-01a-banner-expanded", String(next));
    }
  };

  // Demo-Modus aus lokaler Speicherung lesen
  const demoMode = typeof window !== "undefined" && window.localStorage.getItem("mj-demo-mode-open") === "true";

  // Nach Hooks: Demo-Modus prüfen
  if (!demoMode) return null;

  // Bestimme die Route: Demo erscheint auf /profil ODER /search
  const isProfileRoute = typeof window !== "undefined" && window.location.pathname === "/profil";
  const isSearchRoute = typeof window !== "undefined" && window.location.pathname === "/search";
  const isDemoRoute = isProfileRoute || isSearchRoute;

  // Startseite und authentifizierte Users ausschließen
  const isHomeRoute = typeof window !== "undefined" && window.location.pathname === "/";
  const isAuthenticated =
    typeof window !== "undefined" && window.localStorage.getItem("mj-auth-token") !== null;

  // Demo-Banner nur auf erlaubten Routen und bei anonymem User zeigen
  if (!isDemoRoute || isHomeRoute || isAuthenticated) return null;

  // Texte aus messages holen
  const demoModeText = expanded
    ? messages.tour["01a.banner.expanded"]
    : messages.tour["01a.banner.collapsed"];
  const exitLabel = messages.common.close;

  // Farben: Aurora-Glass
  const bgColor = "rgba(0, 150, 200, 0.95)";
  const glassEffect = "0 4px 20px rgba(0, 0, 0, 0.3), 0 0 10px rgba(0, 150, 200, 0.1)";

  return (
    <div
      className="demo-banner"
      aria-label={exitLabel}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: bgColor,
        color: "white",
        margin: "0.5rem",
        padding: expanded ? "0.75rem 1rem" : "0.35rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: glassEffect,
        borderRadius: "0.5rem",
      }}
    >
      <span style={{ flex: 1, marginRight: "0.5rem" }}>
        {demoModeText}
      </span>

      {/* Kollabierbarer Bereich */}
      {expanded ? (
        <div
          style={{
            flex: "0 0 auto",
            marginLeft: "0.5rem",
            cursor: "pointer",
          }}
          onClick={toggleExpanded}
        >
          <span>−</span>
          <span style={{ marginLeft: "0.5rem", color: "rgba(255, 255, 255, 0.7)", fontStyle: "italic" }}>Beispieldaten</span>
        </div>
      ) : (
        <span
          style={{
            flex: "0 0 1.2rem",
            marginLeft: "0.5rem",
            fontSize: "1.2rem",
            cursor: "pointer",
          }}
          onClick={toggleExpanded}
        >
          {expanded ? "−" : "+"}
        </span>
      )}

      {/* Exit-Button */}
      <button
        onClick={() => {
          window.localStorage.removeItem("mj-demo-mode-open");
          window.location.replace("/");
        }}
        style={{
          background: "none",
          border: "none",
          color: "white",
          fontSize: "1rem",
          cursor: "pointer",
          marginLeft: "0.5rem",
        }}
      >
        ✕
      </button>
    </div>
  );
}