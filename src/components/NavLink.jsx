import React, { useContext } from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';
import { LanguageContext } from '../App';

const NavLink = ({ to, name, children }) => {
  const { language, translations } = useContext(LanguageContext);

  return (
    <RouterNavLink to={to} end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
      {children || translations[language].menu[name]}
    </RouterNavLink>
  );
};

export default NavLink;
