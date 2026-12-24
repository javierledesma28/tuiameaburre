import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "./game";
import { useI18n } from "./i18n";
import RoomScene from "./components/RoomScene";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Ask from "./components/Ask";
import Answer from "./components/Answer";
import Wall from "./components/Wall";
import Creator from "./components/Creator";
import Account from "./components/Account";
import Leaderboard from "./components/Leaderboard";
import Duel from "./components/Duel";
import Hallucination from "./components/Hallucination";
import Daily from "./components/Daily";
import Bubbles from "./components/Bubbles";
import Legal from "./components/Legal";
import Confetti from "./components/Confetti";
import { ACHIEVEMENT_BY_ID } from "./achievements";

const SCREENS: Record<string, React.ComponentType> = {
  home: Home,
  ask: Ask,
  answer: Answer,
  wall: Wall,
  creator: Creator,
  account: Account,
  ranking: Leaderboard,
  duel: Duel,
  halluc: Hallucination,
  daily: Daily,
  map: Bubbles,
  legal: Legal,
};

export default function App() {
  const { screen, confettiKey, toastMsg, toast, unlocked, clearUnlocked, go } = useGame();
  const { t } = useI18n();
  const Current = SCREENS[screen];

  // Aviso único de almacenamiento local (solo funcional; no cookies de rastreo).
  const [storageAck, setStorageAck] = useState(
    typeof window !== "undefined" ? !!localStorage.getItem("privacyAck") : true
  );
  const ackStorage = () => {
    localStorage.setItem("privacyAck", "1");
    setStorageAck(true);
  };

  // Al cambiar de pantalla, volvemos arriba (la versión vanilla lo hacía).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [screen]);

  // Logro desbloqueado → toast festivo (el confeti ya lo dispara el store).
  useEffect(() => {
    if (!unlocked.length) return;
    const id = unlocked[0];
    const a = ACHIEVEMENT_BY_ID[id];
    const extra = unlocked.length > 1 ? ` +${unlocked.length - 1}` : "";
    toast(`${a?.emoji || "🏅"} ${t("achUnlocked")}: ${t("ach_" + id + "_name")}${extra}`);
    clearUnlocked();
  }, [unlocked]);

  // Notificaciones pasivo-agresivas (estilo Duolingo villano) mientras estás en la home.
  useEffect(() => {
    if (screen !== "home") return;
    const msgs = t("nudges") as string[];
    if (!Array.isArray(msgs) || !msgs.length) return;
    const id = window.setInterval(() => {
      toast(`😈 ${msgs[Math.floor(Math.random() * msgs.length)]}`);
    }, 70000);
    return () => window.clearInterval(id);
  }, [screen, t]);

  return (
    <div className="grain relative min-h-screen">
      <RoomScene />
      <div className="grain-overlay" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Nav />

        <main className="flex-1 pt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Current />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="mx-auto max-w-3xl px-5 py-10 text-center font-hand text-base text-muted/70 sm:text-lg">
          {t("footer")}
          <div className="mt-3 flex flex-wrap justify-center gap-5 font-mono text-sm text-muted/50">
            <a href="https://github.com/javierledesma28/tuiameaburre" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-muted/90">github</a>
            <a href="https://linkedin.com/in/ledesmajavier" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-muted/90">linkedin</a>
            <a href="/privacidad" onClick={(e) => { e.preventDefault(); go("legal"); }} className="transition-colors hover:text-muted/90">{t("navLegal")}</a>
          </div>
        </footer>
      </div>

      {/* Aviso único de almacenamiento local (funcional, sin rastreo) */}
      <AnimatePresence>
        {!storageAck && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-xl flex-col items-center gap-2 rounded-[6px] border border-ink/20 bg-night-800/95 px-4 py-3 text-center shadow-lift backdrop-blur-sm sm:flex-row sm:text-left"
          >
            <p className="flex-1 font-hand text-base text-ink/90">
              {t("storageNotice")}{" "}
              <button onClick={() => { ackStorage(); go("legal"); }} className="text-lamp underline">
                {t("navLegal")}
              </button>
            </p>
            <button
              onClick={ackStorage}
              className="shrink-0 rounded-full bg-lamp/20 px-4 py-1 font-marker text-sm text-lamp transition-colors hover:bg-lamp/30"
            >
              {t("storageOk")}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Confetti trigger={confettiKey} />

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 24, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 24, x: "-50%" }}
            className="fixed bottom-7 left-1/2 z-[70] max-w-[90vw] -rotate-1 rounded-[4px] bg-paper px-5 py-3 text-center font-hand text-lg text-paper-ink shadow-lift"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
