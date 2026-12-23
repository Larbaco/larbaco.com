import React, { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import "./styles.css";

// navigator.clipboard only exists on HTTPS or localhost
async function copyText(text) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.className = "contact-copy-field";
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
}

export default function Contact() {
  const { language, translations } = useContext(LanguageContext);
  const content = translations[language].content.contact;
  const [copiedHref, setCopiedHref] = useState(null);
  const primaryItems = content.items.filter((item) => item.copyValue);
  const secondaryItems = content.items.filter((item) => !item.copyValue);

  const copyLabel = language === "pt" ? "Copiar" : "Copy";
  const copiedLabel = language === "pt" ? "Copiado" : "Copied";

  const handleCopy = async (item) => {
    if (!item.copyValue) return;

    const copied = await copyText(item.copyValue).catch(() => false);
    if (!copied) return;
    setCopiedHref(item.href);
    window.setTimeout(() => setCopiedHref(null), 1800);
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
          <section className="contact-primary" aria-label={language === "pt" ? "Contatos principais" : "Primary contact"}>
            {primaryItems.map((item, index) => (
              <article key={item.href} className={`contact-card ${index === 0 ? "contact-card-main" : ""}`}>
                <div>
                  <span className="contact-group">{item.group}</span>
                  <h2>{item.label}</h2>
                  <a href={item.href}>{item.value}</a>
                </div>
                <button type="button" onClick={() => handleCopy(item)} aria-label={`${copiedHref === item.href ? copiedLabel : copyLabel}: ${item.label}`}>
                  {copiedHref === item.href ? copiedLabel : copyLabel}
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
