import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { LanguageContext } from '../App';

// The print version repeats the resume, so search engines should skip it.
const NOINDEX_PATHS = ['/hidden-resume'];

export default function PageMeta() {
  const { pathname } = useLocation();
  const { language, translations } = useContext(LanguageContext);
  const { titles, description } = translations[language].meta;
  const path = pathname.replace(/\/+$/, '') || '/';

  return (
    <Helmet>
      <title>{titles[path] || titles['/']}</title>
      <meta name="description" content={description} />
      {NOINDEX_PATHS.includes(path) && <meta name="robots" content="noindex" />}
    </Helmet>
  );
}
