import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { usePPP } from "@/context/ppp-store";
import { isCallWarningPage } from "./call-warning-pages";
import "./call-warning.css";

const snoozeKey = "tk_scam_call_snooze_until";
const thirtyDays = 30 * 24 * 60 * 60 * 1000;

export function CallWarning() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  return isCallWarningPage(path) ? <WarningDialog key={path} /> : null;
}

function WarningDialog() {
  const { t, lang } = usePPP();
  const dialog = useRef<HTMLDialogElement>(null);
  const snooze = useRef<HTMLInputElement>(null);
  const [report, setReport] = useState(false);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    function show() {
      if (el && !el.open) {
        setReport(false);
        el.showModal();
      }
    }
    function close() {
      el?.close();
    }
    const api = { show, hide: close };
    const host = window as Window & { TakatakScamWarning?: typeof api };
    host.TakatakScamWarning = api;
    try {
      if (!(Number(localStorage.getItem(snoozeKey)) > Date.now())) show();
    } catch {
      show();
    }
    return () => {
      el.close();
      if (host.TakatakScamWarning === api) delete host.TakatakScamWarning;
    };
  }, []);

  function rememberChoice() {
    if (!snooze.current?.checked) return;
    try {
      localStorage.setItem(snoozeKey, String(Date.now() + thirtyDays));
    } catch {
      /* Optional preference. */
    }
  }

  return (
    <dialog
      ref={dialog}
      className="call-warning"
      role="alertdialog"
      aria-labelledby="call-warning-title"
      aria-describedby="call-warning-question"
      onClose={rememberChoice}
    >
      <button
        type="button"
        className="call-warning-close"
        onClick={() => dialog.current?.close()}
        aria-label={t("Close", "Fermer", "Cerrar")}
      >
        ×
      </button>
      <p className="call-warning-brand">
        {t(
          "Déjeuner Montréal — Security",
          "Déjeuner Montréal — Sécurité",
          "Déjeuner Montréal — Seguridad",
        )}
      </p>
      <h2 id="call-warning-title">
        {t(
          "Wait — are you on a call?",
          "Attends — tu es en appel",
          "Espera, ¿estás en una llamada?",
        )}
      </h2>
      <p id="call-warning-question">
        {t(
          "Is someone asking you to do something in your account or make a payment?",
          "Est-ce que quelqu'un te demande d'agir dans ton compte ou de payer ?",
          "¿Alguien te pide hacer algo en tu cuenta o realizar un pago?",
        )}
      </p>
      <p>
        {t(
          "Fraudsters often call pretending to be:",
          "Les fraudeurs appellent souvent en se faisant passer pour :",
          "Los estafadores suelen hacerse pasar por:",
        )}
      </p>
      <ul>
        <li>
          {t(
            "Déjeuner Montréal or a member of our team",
            "Déjeuner Montréal ou un membre de notre équipe",
            "Déjeuner Montréal o alguien de nuestro equipo",
          )}
        </li>
        <li>
          {t(
            "Your bank or credit card company",
            "Ta banque ou ta compagnie de carte de crédit",
            "Tu banco o la compañía de tu tarjeta de crédito",
          )}
        </li>
        <li>
          {t(
            "A government agency (CRA, Service Canada)",
            "Un organisme gouvernemental (ARC, Service Canada)",
            "Un organismo público (ARC, Service Canada)",
          )}
        </li>
        <li>
          {t(
            "Technical support or a security team",
            "Le soutien technique ou un service de sécurité",
            "El soporte técnico o un servicio de seguridad",
          )}
        </li>
        <li>
          {t(
            "An investment adviser or wealth manager",
            "Un conseiller en placement ou un gestionnaire de patrimoine",
            "Un asesor de inversiones o gestor de patrimonio",
          )}
        </li>
      </ul>
      <p>
        {t(
          "Hang up immediately if they ask you to:",
          "Raccroche immédiatement s'ils te demandent de :",
          "Cuelga inmediatamente si te piden:",
        )}
      </p>
      <ul>
        <li>
          {t(
            "Move money or make a payment",
            "Déplacer de l'argent ou faire un paiement",
            "Transferir dinero o hacer un pago",
          )}
        </li>
        <li>
          {t(
            "Share your passwords, PINs or security codes",
            "Partager tes mots de passe, NIP ou codes de sécurité",
            "Compartir tus contraseñas, PIN o códigos de seguridad",
          )}
        </li>
        <li>
          {t(
            "Download an app or share your screen",
            "Télécharger une application ou partager ton écran",
            "Descargar una aplicación o compartir tu pantalla",
          )}
        </li>
        <li>
          {t(
            "Act quickly or face consequences",
            "Agir vite ou subir des conséquences",
            "Actuar de inmediato para evitar consecuencias",
          )}
        </li>
      </ul>
      <div id="call-warning-report" hidden={!report}>
        <strong>{t("Report the call:", "Signale l'appel :", "Denuncia la llamada:")}</strong>{" "}
        {t(
          "Canadian Anti-Fraud Centre",
          "Centre antifraude du Canada",
          "Centro Canadiense Antifraude",
        )}{" "}
        — <a href="tel:+18884958501">1-888-495-8501</a> {t("or", "ou", "o")}{" "}
        <a
          href={`https://antifraudcentre-centreantifraude.ca/report-signalez-${lang === "fr" ? "fra" : "eng"}.htm`}
          target="_blank"
          rel="noopener noreferrer"
        >
          antifraudcentre-centreantifraude.ca
        </a>
        .
        <p>
          {t(
            "Reminder: Déjeuner Montréal will never ask for your password, PIN or a security code over the phone.",
            "Rappel : Déjeuner Montréal ne te demandera jamais ton mot de passe, ton NIP ou un code de sécurité au téléphone.",
            "Déjeuner Montréal nunca te pedirá tu contraseña, PIN o un código de seguridad por teléfono.",
          )}
        </p>
      </div>
      <label>
        <input ref={snooze} type="checkbox" />{" "}
        {t("Hide for 30 days", "Ne plus afficher pendant 30 jours", "No mostrar durante 30 días")}
      </label>
      <button
        className="call-warning-report"
        type="button"
        aria-expanded={report}
        aria-controls="call-warning-report"
        onClick={() => setReport(!report)}
      >
        {t(
          "Report a fraudulent call",
          "Signaler un appel frauduleux",
          "Denunciar una llamada fraudulenta",
        )}
      </button>
      <button className="call-warning-safe" type="button" onClick={() => dialog.current?.close()}>
        {t("I’m safe, close", "Je suis en sécurité, fermer", "Estoy a salvo, cerrar")}
      </button>
    </dialog>
  );
}
