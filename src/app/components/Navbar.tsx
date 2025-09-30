"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const navItems: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Find Jobs", href: "/jobs" },
  { label: "Find Talents", href: "/talents" },
  { label: "About us", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
];

type NavbarProps = {
  onCreateJobClick?: () => void;
};

const Navbar: React.FC<NavbarProps> = ({ onCreateJobClick }) => {
  return (
    <nav className="navbar">
      <div className="logo-area">
        <Image
          src="/logo.png"
          alt="Logo"
          width={38}
          height={38}
          style={{ borderRadius: "8px" }}
        />
      </div>

      <div className="nav-items">
        {navItems.map((item) => (
          <a className="nav-link" href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </div>

      <div className="action-btn-area">
        {onCreateJobClick ? (
          <button type="button" className="create-job-btn" onClick={onCreateJobClick}>
            Create Jobs
          </button>
        ) : (
          <Link href="/create-job" className="create-job-btn" role="button">
            Create Jobs
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


