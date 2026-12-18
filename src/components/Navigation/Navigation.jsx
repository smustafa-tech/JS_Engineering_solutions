import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Building2,
  UsersRound,
  UserCircle2,
  Wallet,
  Menu,
  X,
  Images,
  PenTool,
} from "lucide-react";

import styles from "./Navigation.module.css";
import logo from "/sj_logo.png";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home",             href: "/",              icon: Home },
    { name: "Machinery",        href: "/machinery",     icon: Building2 },
    { name: "CAD-CAM Designs",  href: "/cad-cam-designs", icon: PenTool },
    { name: "Products & Tooling", href: "/dies-gallery", icon: Wallet },
    { name: "About Us",         href: "/about-us",      icon: UsersRound },
    { name: "Gallery",          href: "/gallery",       icon: Images },
    { name: "Contact Us",       href: "/contact-us",    icon: UserCircle2 },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.navContent}>

          {/* Logo */}
          <Link to="/" className={styles.navBrandLink} onClick={() => window.scrollTo(0, 0)}>
            <img src={logo} alt="JS Engineering Solutions" />
            <span className={styles.navBrandText}>
              <span>JS Engineering</span>
              Solutions
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className={styles.desktopNav}>
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => window.scrollTo(0, 0)}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                >
                  <Icon size={15} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={styles.mobileMenuButton}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={styles.mobileMenu}>
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => {
                    setIsOpen(false);
                    window.scrollTo(0, 0);
                  }}
                  className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
