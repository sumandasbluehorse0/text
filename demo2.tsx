import React from "react";
import Header from "../components/Header";
import ContactCard from "../components/ContactCard";

export default function HomePage(): JSX.Element {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <Header title="Welcome — Deno + Next (TSX)" />
      <section style={{ marginTop: 24 }}>
        <h2>Home</h2>
        <p>This is an example home page written in TypeScript + TSX.</p>
      </section>

      <section style={{ marginTop: 32 }}>
        <h3>Contact</h3>
        <ContactCard name="Suman" email="suman@example.com" />
      </section>
    </main>
  );
}
