import React from "react";
import Header from "../../components/Header";

export default function AboutPage(): JSX.Element {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <Header title="About this App" />
      <section style={{ marginTop: 24 }}>
        <h2>About</h2>
        <p>
          This example demonstrates three small TypeScript React (TSX) files:
          <br />- <code>components/Header.tsx</code>
          <br />- <code>app/page.tsx</code>
          <br />- <code>app/about/page.tsx</code>
        </p>
        <p>
          Replace the styles with Tailwind or your CSS system if you prefer.
        </p>
      </section>
    </main>
  );
}
