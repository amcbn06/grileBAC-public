import type { NextConfig } from "next";

const config: NextConfig = {
  // întrebările se citesc de pe disc la pornire
  outputFileTracingIncludes: { "/**": ["./data/questions/*.json", "./data/taxonomy.json"] },
};

export default config;
