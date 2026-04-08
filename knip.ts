import type { KnipConfig } from "knip";
import { sveltePreprocess } from "svelte-preprocess";
import { compile, preprocess } from "svelte/compiler";

export default {
  // compilers: {
  //   svelte: async (source: string) => {
  //     // Preprocess for SCSS and other features
  //     // This is needed for knip to correctly handle things like dynamic imports in Svelte files
  //     const preprocessed = await preprocess(source, sveltePreprocess({}));
  //     return compile(preprocessed.code, {
  //       experimental: {
  //         async: true,
  //       },
  //     }).js.code;
  //   },
  // },
  ignoreDependencies: [],
  ignoreIssues: {},
  sveltekit: {
    config: ["svelte.config.js", "vite.config.ts"],
  },
  tags: ["-lintignore"],
} satisfies KnipConfig;
