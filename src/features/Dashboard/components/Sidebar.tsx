import React, { useState } from 'react';
import {
  FaTooth,
  FaLayerGroup,
  FaInbox,
  FaChartLine,
  FaFlipboard,
  FaTable,
  FaListAlt,
  FaChevronRight
} from "react-icons/fa";
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>('dashboard');

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
    setActiveMenu(menu);
  };

  const handleLinkClick = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    setActiveMenu(key);
  };

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <a href="#" className="sidebar__brand" onClick={(e) => handleLinkClick(e, 'brand')}>
        <FaTooth className="sidebar__icon sidebar__icon--brand" />
        <span className="sidebar__brand-text">Prodent</span>
      </a>
      <ul className="sidebar__menu">
        <li className={`sidebar__menu-item ${activeMenu === 'dashboard' ? 'sidebar__menu-item--active' : ''}`}>
          <a href="#" className="sidebar__link" onClick={(e) => handleLinkClick(e, 'dashboard')}>
            <FaLayerGroup className="sidebar__icon" />
            <span className="sidebar__text">Dashboard</span>
          </a>
        </li>
        <li className="sidebar__divider" data-text={!collapsed ? "Main" : ""}></li>

        <li className={`sidebar__menu-item ${openMenu === 'elements' ? 'sidebar__menu-item--open' : ''} ${activeMenu?.startsWith('elements') ? 'sidebar__menu-item--active' : ''}`}>
          <button className="sidebar__link" onClick={() => toggleMenu('elements')} type="button">
            <FaInbox className="sidebar__icon" />
            {!collapsed && <span className="sidebar__text">Elements</span>}
            <FaChevronRight className={`sidebar__icon-right ${openMenu === 'elements' ? 'sidebar__icon-right--rotated' : ''}`} />
          </button>
          {!collapsed && (
            <ul className={`sidebar__submenu ${openMenu === 'elements' ? 'sidebar__submenu--show' : ''}`}>
              <li className={`sidebar__submenu-item ${activeMenu === 'elements:Alert' ? 'sidebar__submenu-item--active' : ''}`}>
                <a href="#" onClick={(e) => handleLinkClick(e, 'elements:Alert')}>Alert</a>
              </li>
              <li className={`sidebar__submenu-item ${activeMenu === 'elements:Badges' ? 'sidebar__submenu-item--active' : ''}`}>
                <a href="#" onClick={(e) => handleLinkClick(e, 'elements:Badges')}>Badges</a>
              </li>
              <li className={`sidebar__submenu-item ${activeMenu === 'elements:Breadcrumbs' ? 'sidebar__submenu-item--active' : ''}`}>
                <a href="#" onClick={(e) => handleLinkClick(e, 'elements:Breadcrumbs')}>Breadcrumbs</a>
              </li>
              <li className={`sidebar__submenu-item ${activeMenu === 'elements:Button' ? 'sidebar__submenu-item--active' : ''}`}>
                <a href="#" onClick={(e) => handleLinkClick(e, 'elements:Button')}>Button</a>
              </li>
            </ul>
          )}
        </li>

        <li className={`sidebar__menu-item ${activeMenu === 'charts' ? 'sidebar__menu-item--active' : ''}`}>
          <a href="#" className="sidebar__link" onClick={(e) => handleLinkClick(e, 'charts')}>
            <FaChartLine className="sidebar__icon" />
            {!collapsed && <span className="sidebar__text">Charts</span>}
          </a>
        </li>

        <li className={`sidebar__menu-item ${activeMenu === 'widgets' ? 'sidebar__menu-item--active' : ''}`}>
          <a href="#" className="sidebar__link" onClick={(e) => handleLinkClick(e, 'widgets')}>
            <FaFlipboard className="sidebar__icon" />
            {!collapsed && <span className="sidebar__text">Widgets</span>}
          </a>
        </li>

        <li className="sidebar__divider" data-text="Table and Forms"></li>

        <li className={`sidebar__menu-item ${activeMenu === 'tables' ? 'sidebar__menu-item--active' : ''}`}>
          <a href="#" className="sidebar__link" onClick={(e) => handleLinkClick(e, 'tables')}>
            <FaTable className="sidebar__icon" />
            {!collapsed && <span className="sidebar__text">Tables</span>}
          </a>
        </li>

        <li className={`sidebar__menu-item ${openMenu === 'forms' ? 'sidebar__menu-item--open' : ''} ${activeMenu?.startsWith('forms') ? 'sidebar__menu-item--active' : ''}`}>
          <button
            className="sidebar__link"
            onClick={() => toggleMenu('forms')}
            type="button"
          >
            <FaListAlt className="sidebar__icon" />
            {!collapsed && <span className="sidebar__text">Forms</span>}
            <FaChevronRight className={`sidebar__icon-right ${openMenu === 'forms' ? 'sidebar__icon-right--rotated' : ''}`} />
          </button>
          {!collapsed && (
            <ul className={`sidebar__submenu ${openMenu === 'forms' ? 'sidebar__submenu--show' : ''}`}>
              <li className={`sidebar__submenu-item ${activeMenu === 'forms:Basic' ? 'sidebar__submenu-item--active' : ''}`}><a href="#" onClick={(e) => handleLinkClick(e, 'forms:Basic')}>Basic</a></li>
              <li className={`sidebar__submenu-item ${activeMenu === 'forms:Select' ? 'sidebar__submenu-item--active' : ''}`}><a href="#" onClick={(e) => handleLinkClick(e, 'forms:Select')}>Select</a></li>
              <li className={`sidebar__submenu-item ${activeMenu === 'forms:Checkbox' ? 'sidebar__submenu-item--active' : ''}`}><a href="#" onClick={(e) => handleLinkClick(e, 'forms:Checkbox')}>Checkbox</a></li>
              <li className={`sidebar__submenu-item ${activeMenu === 'forms:Radio' ? 'sidebar__submenu-item--active' : ''}`}><a href="#" onClick={(e) => handleLinkClick(e, 'forms:Radio')}>Radio</a></li>
            </ul>
          )}
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
