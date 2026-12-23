import fs from 'node:fs';
import React from 'react';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App, { APP_CONFIG } from './App';
import projectsEn from './pages/projects/en.json';
import projectsPt from './pages/projects/pt.json';

const readData = (language) => JSON.parse(fs.readFileSync(`public/data/${language}.json`, 'utf8'));
const resume = { pt: readData('pt'), en: readData('en') };

// Same keys, same list sizes and the same values for what is not translated.
const LANGUAGE_NEUTRAL_KEYS = ['dates', 'period', 'href', 'copyValue', 'email', 'phone', 'website', 'linkedin', 'demoUrl', 'codeUrl', 'id', 'variant'];

const shape = (value, key) => {
  if (Array.isArray(value)) return value.map((item) => shape(item));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, shape(item, name)]));
  }
  return LANGUAGE_NEUTRAL_KEYS.includes(key) ? value : typeof value;
};

describe('content in Portuguese and English', () => {
  it.each([
    ['resume data', resume.pt, resume.en],
    ['projects page', projectsPt, projectsEn],
    ['page texts', APP_CONFIG.translations.pt, APP_CONFIG.translations.en]
  ])('has the same structure: %s', (_name, pt, en) => {
    expect(shape(pt)).toEqual(shape(en));
  });

  it.each(['pt', 'en'])('lists the same projects on the page and in the resume (%s)', (language) => {
    const page = (language === 'pt' ? projectsPt : projectsEn).projects;

    expect(resume[language].projects.map((project) => project.name)).toEqual(page.map((project) => project.title));
  });
});

describe('pages', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', async (url) => ({
      ok: true,
      json: async () => resume[url.includes('/en.json') ? 'en' : 'pt']
    }));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  const routes = Object.keys(APP_CONFIG.translations.pt.meta.titles);

  it.each(routes.flatMap((route) => [[route, 'pt'], [route, 'en']]))('%s has its own title and one h1 (%s)', async (route, language) => {
    localStorage.setItem('language', language);
    window.history.pushState({}, '', route);
    render(<App />);

    expect(await screen.findAllByRole('heading', { level: 1 })).toHaveLength(1);
    await waitFor(() => expect(document.title).toBe(APP_CONFIG.translations[language].meta.titles[route]));
  });
});
