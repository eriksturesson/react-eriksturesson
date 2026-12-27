# eriksturesson.se

Source code for my personal website, [eriksturesson.se](https://eriksturesson.se). The site showcases my professional background, skills and projects.

The application is a React + TypeScript/Vite frontend served in production by a small Express wrapper (`server.ts`) that also exposes `/health`.

## Local development

```bash
npm ci
npm run dev
```

To exercise the actual production server path locally:

```bash
npm run build
npm run build:server
npm run start:server
```

`src/config.ts` contains Firebase client configuration and is deliberately committed; it is not treated as a secret. The site does not use Firebase as its primary production runtime.

## CV files

All eight CV files in `public/` (four roles, Swedish and English) are built from one source, `cv/content.mjs`. Edit the text there and run:

```bash
npm run cv
```

It needs Chrome or Edge on the computer. Nothing is written if a text does not fit its page. Do not edit the PDF files by hand.

## Production

The canonical production runtime is declared in [`eriksturesson/home-infra`](https://github.com/eriksturesson/home-infra):

```text
eriksturesson.se
    -> Cloudflare routing
    -> M70Q Kubernetes-native tunnel
    -> K3s Service
    -> Helm-managed eriksturesson-se Pods
```

GitHub Actions in this repository publish multi-arch images to **GitHub Container Registry (GHCR)**. `home-infra` pins the production release by immutable `sha-<commit>` tag **and digest** in:

```text
k8s/environments/m70q/eriksturesson-se/values.yaml
```

`latest` can exist as a convenience publishing alias, but it is not canonical production state.

Older documentation and branches that describe M70Q/Pi nodes pulling mutable Docker Hub images with cron are historical. Do not restore that path because those files/branches still exist.

A Firebase Hosting workflow/resource may remain as a fallback path. It is not the primary M70Q runtime; cloud/fallback retirement decisions should be made from current dependency/runtime evidence rather than old docs.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the repository-level architecture and `home-infra/docs/canonical-runtime-map.md` for the cross-system source-of-truth map.

## Runtime and security verification

Use Node 24 for the non-root Docker runtime; CI tests Node 22/24/26 with the committed npm lockfile. Only Express, its rate limiter and Helmet are installed in the production image; frontend and build tooling are build dependencies. The unused legacy Firebase database helper and SDK are removed (no application imports; deployed database/storage rules are deny-all). Existing client config is retained as reference; Firebase Hosting does not require the client SDK. The unused security-reporter and react-helmet packages are no longer installed (the portfolio references to the security-reporter project are unchanged). Use the separate reporter project for audit tooling. HTTP tests cover CSP hashes, health, missing assets, request bodies and navigation limits. Trust-proxy topology still requires real M70Q verification; no change to proxy trust or GitOps release identity is made here.

Firebase live hosting is explicitly manual-only from master: no automatic fallback deployment on app changes. Existing Firebase project, staging workflow and credentials are not changed. GHCR publishing and home-infra immutable image promotion remain distinct steps.
