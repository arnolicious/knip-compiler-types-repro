# Knip: Svelte compiler + Type imports repro

When using knip with the "real" svelte compiler, knip fails to detect types that are imported in svelte files.

When not using the "real" svelte compiler, knip detects the types just fine, but then failes to detect svelte specific features, such as dynamic component imports.

## Repro:
1. Clone this repo
  - Notice the commented out compiler in `knip.ts` 
2. Run `npm install`
3. Run `npm run knip` -> Unused file: `src/routes/Header.svelte`

4. Uncomment the "real" svelte compiler in `knip.ts`
5. Run `npm run knip` -> Unused file: `src/lib/types.ts`
