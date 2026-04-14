import { defineConfig } from "sanity";
import { schemaTypes } from "./sanity/schema";

export default defineConfig({
  name: "burger-bar-jojo",
  title: "Burger Bar JOJO",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  schema: {
    types: schemaTypes,
  },
});
