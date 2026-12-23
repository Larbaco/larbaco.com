import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { LanguageContext } from '../App';

// The print version repeats the resume, so search engines should skip it.
const NOINDEX_PATHS = ['/hidden-resume'];

export default function PageMeta() {
  const { pathname } = useLocation();
  const { language, translations } = useContext(LanguageContext);
  const { titles, notFoundTitle, description } = translations[language].meta;
  // The router ignores case and a final slash, so the lookup does too.
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const isKnown = path in titles;

  return (
    <Helmet>
      <title>{isKnown ? titles[path] : notFoundTitle}</title>
      <meta name="description" content={description} />
      {(!isKnown || NOINDEX_PATHS.includes(path)) && <meta name="robots" content="noindex" />}
    </Helmet>
  );
}
