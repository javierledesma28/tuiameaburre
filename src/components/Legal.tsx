import { useGame } from "../game";
import { useI18n } from "../i18n";

// Privacidad + términos + aviso de almacenamiento local, en un solo lugar.
// Contenido bilingüe directo (no vale la pena i18n-ear cada párrafo).
const ES = {
  title: "Privacidad y términos",
  sub: "En criollo, sin letra chica escondida.",
  sections: [
    ["Qué guardamos", [
      "Un identificador anónimo en tu navegador (localStorage) para reconocer tu sesión y tus créditos. No es una cookie de rastreo.",
      "Si te das de alta: tu apodo y, solo si querés, un email (no lo verificamos ni te mandamos nada), tu sexo y tus preferencias de juego.",
      "Tu país aproximado (por IP, vía Cloudflare) y estadísticas del juego (partidas, coronas, rachas, logros, reacciones y reportes).",
      "Lo que escribís en el juego (preguntas y respuestas) se muestra públicamente en el muro. No pongas datos personales, ni tuyos ni de otros.",
      "Contamos las visitas con Umami, una herramienta de analítica que corre en un servidor propio (analytics.t28.io). Anota de forma anónima qué página se abrió, desde qué sitio llegaste, tu país aproximado, navegador, sistema, tamaño de pantalla e idioma. No usa cookies, no guarda tu IP, no arma perfiles tuyos, no registra lo que escribís en el juego y respeta la señal «No rastrear» de tu navegador.",
    ]],
    ["Qué NO hacemos", [
      "No vendemos tus datos. No hay publicidad ni herramientas de analítica de terceros: las visitas las medimos nosotros, en un servidor propio.",
      "No usamos cookies de marketing. El único almacenamiento es funcional (tu sesión).",
    ]],
    ["Cuando te contesta un bot", [
      "Si no hay nadie del otro lado, a veces contesta un bot. Algunas de esas respuestas las escribe Claude, un modelo de inteligencia artificial de Anthropic.",
      "En ese caso le mandamos a Anthropic el texto de tu pregunta para que la conteste. No le mandamos tu apodo, tu email ni tu identificador.",
    ]],
    ["Quién más interviene", [
      "Cloudflare está entre tu navegador y nuestro servidor, así que ve tu IP. Nosotros la usamos en el momento para calcular el país y frenar abusos, y no la guardamos en la base de datos.",
      "Las tipografías se descargan de Google Fonts, que también recibe tu IP.",
    ]],
    ["Reglas de convivencia", [
      "Nada de odio, acoso, datos personales de otros, spam ni contenido ilegal.",
      "El contenido puede filtrarse, ocultarse por reportes o borrarse. Jugás fingiendo ser una IA: sé creativo, no cruel.",
      "El juego se ofrece “tal cual”, sin garantías. Puede haber caídas o reinicios.",
    ]],
    ["Tus datos", [
      "Podés borrar tu identidad local vaciando el almacenamiento del sitio en tu navegador.",
      "Para ver, corregir o borrar lo que hay en el servidor (cuenta, apodo, email o algo que escribiste), escribinos.",
      "Hoy no hay una fecha de borrado automático. Hacemos copias de seguridad cada 6 horas y quedan las últimas 14: lo que borramos puede seguir ahí unos días más.",
    ]],
    ["Quién responde por tus datos", [
      "Titular: [COMPLETAR: nombre y apellido o razón social]",
      "Correo de contacto: [COMPLETAR: correo para pedidos de privacidad]",
    ]],
  ],
  contact: "Dudas o pedidos: ",
  updated: "Última actualización: 24 de diciembre de 2026.",
};
const EN = {
  title: "Privacy & terms",
  sub: "Plain and short, no hidden fine print.",
  sections: [
    ["What we store", [
      "An anonymous id in your browser (localStorage) to recognize your session and credits. Not a tracking cookie.",
      "If you sign up: your nickname and, only if you want, an email (unverified — we never email you), your sex and your game preferences.",
      "Your approximate country (by IP, via Cloudflare) and game stats (games, crowns, streaks, achievements, reactions and reports).",
      "What you type in the game (questions and answers) is shown publicly on the board. Don't post personal data, yours or anyone else's.",
      "We count visits with Umami, an analytics tool that runs on our own server (analytics.t28.io). It anonymously notes which page was opened, where you came from, your approximate country, browser, system, screen size and language. It uses no cookies, doesn't store your IP, doesn't build profiles of you, doesn't record what you type in the game and honors your browser's “Do Not Track” signal.",
    ]],
    ["What we DON'T do", [
      "We don't sell your data. No ads and no third-party analytics tools: we measure visits ourselves, on our own server.",
      "No marketing cookies. The only storage is functional (your session).",
    ]],
    ["When a bot answers you", [
      "If nobody is on the other side, a bot sometimes answers. Some of those answers are written by Claude, an artificial intelligence model made by Anthropic.",
      "When that happens we send Anthropic the text of your question so it can answer. We don't send your nickname, your email or your id.",
    ]],
    ["Who else is involved", [
      "Cloudflare sits between your browser and our server, so it sees your IP. We use it on the spot to work out the country and stop abuse, and we don't store it in the database.",
      "Fonts are downloaded from Google Fonts, which also receives your IP.",
    ]],
    ["House rules", [
      "No hate, harassment, others' personal data, spam or illegal content.",
      "Content may be filtered, hidden by reports, or removed. You're pretending to be an AI: be creative, not cruel.",
      "The game is provided “as is”, no warranties. Outages and resets can happen.",
    ]],
    ["Your data", [
      "You can delete your local identity by clearing the site's storage in your browser.",
      "To see, correct or delete what's on the server (account, nickname, email or something you wrote), reach out.",
      "There is no automatic deletion date today. We back up every 6 hours and keep the last 14 copies: something we delete may stay there for a few more days.",
    ]],
    ["Who is responsible for your data", [
      "Owner: [COMPLETAR: full name or company name]",
      "Contact email: [COMPLETAR: email for privacy requests]",
    ]],
  ],
  contact: "Questions or requests: ",
  updated: "Last updated: December 24, 2026.",
};

// Los datos legales que faltan se ven marcados a propósito: no publicar con ninguno a la vista.
const conHuecos = (texto: string) =>
  texto.split(/(\[COMPLETAR: [^\]]+\])/).map((parte, i) =>
    parte.startsWith("[COMPLETAR:") ? <mark key={i} className="rounded bg-lamp px-1 text-night-900">{parte}</mark> : parte
  );

export default function Legal() {
  const { go } = useGame();
  const { t, lang } = useI18n();
  const c = lang === "en" ? EN : ES;
  return (
    <div className="mx-auto max-w-2xl px-5 pb-16">
      <button onClick={() => go("home")} className="font-hand text-xl text-muted hover:text-ink">
        {t("back")}
      </button>
      <h2 className="mb-1 mt-2 font-marker text-3xl text-ink sm:text-4xl">{c.title}</h2>
      <p className="mb-6 font-hand text-xl text-muted">{c.sub}</p>

      <div className="space-y-5">
        {c.sections.map(([h, items]) => (
          <section key={h as string} className="rounded-[10px] border border-ink/10 bg-night-800/50 p-4">
            <h3 className="mb-2 font-marker text-xl text-lamp">{h as string}</h3>
            <ul className="list-disc space-y-1.5 pl-5 font-hand text-lg text-ink/85">
              {(items as string[]).map((it, i) => (
                <li key={i}>{conHuecos(it)}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-6 font-hand text-lg text-muted">
        {c.contact}
        <a
          href="https://linkedin.com/in/ledesmajavier"
          target="_blank"
          rel="noopener noreferrer"
          className="text-lamp underline"
        >
          LinkedIn
        </a>
      </p>
      <p className="mt-2 font-hand text-base text-muted">{c.updated}</p>
    </div>
  );
}
