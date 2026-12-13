# ==========================================
# Multi-Stage Dockerfile for Velora-new
# Framework: Astro 7 (SSR @astrojs/node standalone)
# Package Manager: pnpm
# ==========================================

FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN apk add --no-cache libc6-compat && corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# ------------------------------------------
# Stage 1: Install dependencies
# ------------------------------------------
FROM base AS deps
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile || pnpm install --no-frozen-lockfile

# ------------------------------------------
# Stage 2: Build Astro SSR application
# ------------------------------------------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
RUN pnpm build
RUN pnpm prune --prod

# ------------------------------------------
# Stage 3: Minimal Production Runner
# ------------------------------------------
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 velora

COPY --from=builder --chown=velora:nodejs /app/dist ./dist
COPY --from=builder --chown=velora:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=velora:nodejs /app/package.json ./package.json

RUN mkdir -p /app/public/uploads/media/user /app/.astro && \
    chown -R velora:nodejs /app/public /app/.astro

USER velora

EXPOSE 4321

CMD ["node", "./dist/server/entry.mjs"]
