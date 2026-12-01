# Build context is the repo root so workspace installs see every package.json.
# shortcut: the runtime stage copies the whole built workspace; slim it per framework (standalone output, turbo prune) when image size matters.
FROM oven/bun:1.4.5-slim AS build
WORKDIR /repo
ENV SKIP_ENV_VALIDATION=1 COREPACK_ENABLE_DOWNLOAD_PROMPT=0
COPY . .
RUN bun install
RUN cd apps/api && bun run build

FROM oven/bun:1.4.5-slim
WORKDIR /repo
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3001
COPY --from=build /repo /repo
WORKDIR /repo/apps/api
EXPOSE 3001
CMD ["bun","run","start"]
