## Timeboost Indexer

Indexes Arbitrum [ExpressLaneAuction](https://docs.arbitrum.io/how-arbitrum-works/timeboost) events using [Envio HyperIndex](https://docs.envio.dev).

### Pre-requisites

- [Node.js v22+ (v24 recommended)](https://nodejs.org/en/download/current)
- [pnpm (use v8 or newer)](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)
- A HyperSync API token — get one at [envio.dev](https://envio.dev)

### Setup

```bash
pnpm install
cp .env.example .env
```

Add your HyperSync token to `.env`:

```
ENVIO_API_TOKEN=your_token_here
```

### Run

```bash
pnpm dev
```

Visit http://localhost:8080 to see the GraphQL Playground, local password is `testing`.

### Generate files from `config.yaml` or `schema.graphql`

```bash
pnpm codegen
```
