"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Find Jobs", href: "/jobs" },
  { label: "Find Talents", href: "/talents" },
  { label: "About us", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
];

type NavbarProps = {
  onCreateJobClick?: () => void;
};

const Navbar: React.FC<NavbarProps> = ({ onCreateJobClick }) => (
  <nav className="navbar">
    <div className="logo-area">
      {/* Replace with your actual logo file as needed */}
      <Image src="/logo.png" alt="Logo" width={48} height={48} style={{ borderRadius: 12 }} />
    </div>
    <div className="nav-items">
      {navItems.map((item) => (
        <Link className="nav-link" href={item.href} key={item.href}>
          {item.label}
        </Link>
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

export default Navbar;
