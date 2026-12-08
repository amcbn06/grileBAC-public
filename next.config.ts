import type { NextConfig } from "next";

const config: NextConfig = {
  // întrebările se citesc de pe disc la pornire
  outputFileTracingIncludes: { "/**": ["./data/subjects.json", "./data/*/taxonomy.json", "./data/*/questions/*.json", "./data/*/flashcards.json", "./data/*/lectii/**/*"] },
  // adresele vechi (înainte de materii) duc la biologie; query string-ul se păstrează
  async redirects() {
    return [
      { source: "/capitol/:id", destination: "/bio/capitol/:id", permanent: false },
      { source: "/exersare", destination: "/bio/exersare", permanent: false },
      { source: "/examen", destination: "/bio/examen", permanent: false },
      { source: "/examen/:path*", destination: "/bio/examen/:path*", permanent: false },
      { source: "/clasament", destination: "/bio/clasament", permanent: false },
    ];
  },
};

export default config;
