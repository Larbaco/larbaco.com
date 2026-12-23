import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faGlobe,
  faBriefcase,
  faGraduationCap
} from '@fortawesome/free-solid-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';

// The icon CSS ships in the bundle, so no inline <style> is injected and the
// Content-Security-Policy in firebase.json can stay without 'unsafe-inline'.
config.autoAddCss = false;

library.add(
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faGlobe,
  faLinkedin,
  faBriefcase,
  faGraduationCap
);
