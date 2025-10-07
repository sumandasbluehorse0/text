"use client";
import Link from "next/link";
import React from "react";

export interface HeaderProps {
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ title = "My Deno/Next App" }) => {
  return (
    <header style={{ padding: "1rem 2rem", borderBottom: "1px solid #eee" }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      <nav style={{ marginTop: 8 }}>
        <Link href="/">Home</Link> <span style={{ margin: "0 8px" }}>•</span>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
};

export default Header;
