import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { SITE_NAME } from '../../config/site';
import { MAIN_NAV, MOBILE_NAV } from '../../data/navigation';

const Chevron = () => (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

/**
 * Desktop dropdown. Opens on hover (with a short close delay so the pointer can travel to the menu),
 * on click/tap, and from the keyboard; Escape closes it and returns focus to the button.
 */
function NavDropdown({ item, open, onOpen, onClose }) {
  const closeTimer = useRef(null);
  const buttonRef = useRef(null);
  const pointerType = useRef(null); // pointer that pressed the button; null for keyboard activation
  const menuId = `menu-${item.label.toLowerCase().replace(/\W+/g, '-')}`;

  const cancelClose = () => clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(onClose, 150);
  };
  useEffect(() => cancelClose, []);

  return (
    <div
      className={`dropdown${open ? ' open' : ''}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return; // touch/pen: open by tapping instead
        cancelClose();
        onOpen();
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && scheduleClose()}
      onBlur={(e) => {
        // keyboard: close once focus leaves the button and its menu
        if (!e.currentTarget.contains(e.relatedTarget)) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          onClose();
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="nav-link"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onPointerDown={(e) => {
          pointerType.current = e.pointerType;
        }}
        onClick={() => {
          // A mouse click on an already hover-opened menu keeps it open; taps and Enter/Space toggle it.
          if (!open) onOpen();
          else if (pointerType.current !== 'mouse') onClose();
          pointerType.current = null;
        }}
      >
        {item.label} <Chevron />
      </button>
      <div id={menuId} className="dropdown-menu">
        {item.children.map((child) => (
          <Link key={child.to} to={child.to} onClick={onClose} tabIndex={open ? 0 : -1}>
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // label of the open desktop dropdown, if any
  const navRef = useRef(null);
  const { pathname } = useLocation();

  // Close the mobile menu and any dropdown whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Close the open dropdown on a click/tap anywhere outside the nav
  useEffect(() => {
    if (!openDropdown) return undefined;
    const onPointerDown = (e) => {
      if (!navRef.current?.contains(e.target)) setOpenDropdown(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openDropdown]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-forest/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        <Link to="/" className="flex-shrink-0">
          <img src={logo} alt={SITE_NAME} className="h-10 sm:h-14 w-auto object-contain" />
        </Link>

        <nav ref={navRef} className="hidden lg:flex items-center gap-0.5" aria-label="Main">
          {MAIN_NAV.map((item) =>
            item.children ? (
              <NavDropdown
                key={item.label}
                item={item}
                open={openDropdown === item.label}
                onOpen={() => setOpenDropdown(item.label)}
                onClose={() => setOpenDropdown((current) => (current === item.label ? null : current))}
              />
            ) : (
              <Link key={item.to} to={item.to} className="nav-link">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="lg:hidden w-11 h-11 rounded-full bg-forest text-gold flex items-center justify-center"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu lg:hidden bg-white border-t border-forest/10${menuOpen ? ' open' : ''}`}
      >
        <div className="max-w-7xl mx-auto p-3 grid grid-cols-2 gap-1 text-sm">
          {MOBILE_NAV.map((item) => (
            <Link key={item.to} to={item.to} className="nav-link" onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
