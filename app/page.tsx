"use client";

import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { Footer } from "./components/footer";

export default function Home() {
  return (
    <main className="p-6">
      <Header />
      <Hero />
      <Footer />
    </main>
  );
}
