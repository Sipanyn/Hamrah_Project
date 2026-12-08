# Multi-stage build: Vite production bundle served by nginx.
# The /api/* serverless functions stay on Vercel; the container only
# proxies them (set API_ORIGIN at `docker run`, never bake secrets in).

# ---- build stage ----
FROM node:22-alpine AS build
WORKDIR /app

# Install exactly the locked dependencies first (better layer caching).
# --ignore-scripts skips the @sparticuz/chromium postinstall (it extracts a
# ~130 MB Chromium that only the Vercel functions need, never the container).
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --ignore-scripts

COPY . .
RUN npm run build

# ---- runtime stage ----
FROM nginx:1.27-alpine

# The official nginx image runs envsubst on /etc/nginx/templates/*.template
# at container start, so ${API_ORIGIN} is filled from the environment.
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
