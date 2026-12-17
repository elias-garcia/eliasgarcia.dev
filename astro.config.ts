import { defineConfig } from "astro/config";
import tomo from "astro-tomo";

export default defineConfig({
  site: "https://eliasgarcia.dev",
  integrations: [
    tomo({
      // Off, search, its button and ⌘K are left out of the build.
      search: false,
      accent: "indigo",
      font: "Inter",
      // The pages' `lang` and the language dates are formatted in.
      locale: "en",
    }),
  ],
});
