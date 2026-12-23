import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../App";

export default function NotFound() {
  const { language, translations } = useContext(LanguageContext);
  const content = translations[language].content.notFound;

  return (
    <div className="page-container home-page">
      <section className="home-hero not-found">
        <p className="home-label">404</p>
        <h1>{content.title}</h1>
        <p className="home-summary">{content.text}</p>
        <div className="home-actions">
          <Link to="/" className="home-action primary">{content.link}</Link>
        </div>
      </section>
    </div>
  );
}
