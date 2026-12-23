import fs from 'node:fs';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App, { APP_CONFIG } from './App';
import projectsEn from './pages/projects/en.json';
import projectsPt from './pages/projects/pt.json';

const readData = (language) => JSON.parse(fs.readFileSync(`public/data/${language}.json`, 'utf8'));
const resume = { pt: readData('pt'), en: readData('en') };

// Same keys, same list sizes and the same values for what is not translated.
const LANGUAGE_NEUTRAL_KEYS = ['dates', 'period', 'href', 'copyValue', 'email', 'phone', 'website', 'linkedin', 'demoUrl', 'codeUrl', 'url', 'id', 'variant'];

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

    const unsafeLinks = [...document.querySelectorAll('a[target="_blank"]')].filter((link) => !link.relList.contains('noopener'));
    expect(unsafeLinks).toEqual([]);
  });

  it('shows a noindex page for an unknown address', async () => {
    window.history.pushState({}, '', '/nao-existe');
    render(<App />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument();
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex'));
  });

  it('keeps the print resume out of search engines in any letter case', async () => {
    window.history.pushState({}, '', '/Hidden-Resume/');
    render(<App />);

    await waitFor(() => expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex'));
    expect(document.title).toBe(APP_CONFIG.translations.pt.meta.titles['/hidden-resume']);
  });

  it('opens in Portuguese when the saved language is not valid', () => {
    localStorage.setItem('language', 'pt-BR');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Thiago Cabral');
    expect(document.documentElement.lang).toBe('pt');
  });

  it('opens and changes language when the browser blocks storage', () => {
    const blocked = () => { throw new DOMException('blocked', 'SecurityError'); };
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked, clear: () => {} });
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /english/i }));
    expect(document.documentElement.lang).toBe('en');
  });

  it('says so when the browser refuses to copy', async () => {
    vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { clipboard: { writeText: () => Promise.reject(new Error('refused')) } }));
    document.execCommand = () => false;
    window.history.pushState({}, '', '/contact');
    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: /copiar/i })[0]);
    expect(await screen.findByText('Não copiou')).toBeInTheDocument();
  });
});

describe('hosting rules', () => {
  const { hosting } = JSON.parse(fs.readFileSync('firebase.json', 'utf8'));
  const csp = hosting.headers.flatMap((rule) => rule.headers).find((header) => header.key === 'Content-Security-Policy').value;
  const directive = (name) => csp.split('; ').find((part) => part.startsWith(`${name} `));

  it('does not answer a missing file with the app page', () => {
    expect(hosting.rewrites).toEqual([{ source: '!/@(assets|images|data)/**', destination: '/index.html' }]);
  });

  it('allows the fonts the page asks for and no inline script', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    const stylesheet = new URL(html.match(/href="(https:[^"]+)" rel="stylesheet"/)[1]).origin;

    expect(directive('style-src')).toContain(stylesheet);
    expect(directive('font-src')).toContain('https://fonts.gstatic.com');
    expect(directive('script-src')).not.toContain('unsafe-inline');
  });
});
