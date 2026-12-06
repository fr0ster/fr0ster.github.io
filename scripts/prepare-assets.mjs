import { cp, mkdir, rm } from 'node:fs/promises';
const target = new URL('../assets/js/mermaid/', import.meta.url);
const source = new URL('../node_modules/mermaid/dist/', import.meta.url);
await rm(target, { recursive: true, force: true });
await mkdir(new URL('chunks/', target), { recursive: true });
await cp(new URL('mermaid.esm.min.mjs', source), new URL('mermaid.esm.min.mjs', target));
await cp(new URL('chunks/mermaid.esm.min/', source), new URL('chunks/mermaid.esm.min/', target), {
  recursive: true,
  filter: path => !path.endsWith('.map')
});
await cp(new URL('../node_modules/mermaid/LICENSE', import.meta.url), new URL('LICENSE.txt', target));
