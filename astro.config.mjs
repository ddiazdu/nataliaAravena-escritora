import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://docs.astro.build/en/guides/integrations-guide/react/
export default defineConfig({
    integrations: [react()],
});
