import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../App";
import "./styles.css";

// navigator.clipboard only exists on HTTPS or localhost, and the browser may refuse it
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithSelection(text);
  }
}

function copyWithSelection(text) {
  const focused = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.className = "contact-copy-field";
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  focused?.focus();
  return copied;
}

export default function Contact() {
  const { language, translations } = useContext(LanguageContext);
  const content = translations[language].content.contact;
  const [copyResult, setCopyResult] = useState({ href: null, copied: false });
  const timerRef = useRef(null);
  const primaryItems = content.items.filter((item) => item.copyValue);
  const secondaryItems = content.items.filter((item) => !item.copyValue);

  const copyLabel = language === "pt" ? "Copiar" : "Copy";
  const copiedLabel = language === "pt" ? "Copiado" : "Copied";
  const failedLabel = language === "pt" ? "Não copiou" : "Not copied";

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const getLabel = (item) => {
    if (copyResult.href !== item.href) return copyLabel;
    return copyResult.copied ? copiedLabel : failedLabel;
  };

  const handleCopy = async (item) => {
    if (!item.copyValue) return;

    const copied = await copyText(item.copyValue);
    window.clearTimeout(timerRef.current);
    setCopyResult({ href: item.href, copied });
    timerRef.current = window.setTimeout(() => setCopyResult({ href: null, copied: false }), 1800);
  };

  return (
    <div className="page-container contact-page">
      <section className="contact-shell">
        <div className="contact-header">
          <p className="contact-label">04 / {content.title}</p>
          <h1>{content.title}</h1>
          <p className="contact-intro">{content.intro}</p>
          <p className="contact-availability">{content.availability}</p>
          <p className="contact-note">{content.responseNote}</p>
        </div>

        <div className="contact-panel">
          <span role="status" className="visually-hidden">
            {copyResult.href ? `${copyResult.copied ? copiedLabel : failedLabel}: ${primaryItems.find((item) => item.href === copyResult.href)?.label}` : ""}
          </span>
          <section className="contact-primary" aria-label={language === "pt" ? "Contatos principais" : "Primary contact"}>
            {primaryItems.map((item, index) => (
              <article key={item.href} className={`contact-card ${index === 0 ? "contact-card-main" : ""}`}>
                <div>
                  <span className="contact-group">{item.group}</span>
                  <h2>{item.label}</h2>
                  <a href={item.href}>{item.value}</a>
                </div>
                <button type="button" onClick={() => handleCopy(item)} aria-label={`${copyLabel}: ${item.label}`}>
                  {getLabel(item)}
                </button>
              </article>
            ))}
          </section>

          <section className="contact-secondary" aria-label={language === "pt" ? "Canais profissionais" : "Professional channels"}>
            {secondaryItems.map((item) => (
              <article key={item.href} className="contact-card contact-card-compact">
                <div>
                  <span className="contact-group">{item.group}</span>
                  <h2>{item.label}</h2>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {item.value}
                  </a>
                </div>
              </article>
            ))}
          </section>
        </div>
      </section>
    </div>
  );
}
