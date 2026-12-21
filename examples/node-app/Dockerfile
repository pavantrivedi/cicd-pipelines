FROM node:26-alpine

ENV NODE_ENV=production
WORKDIR /app

# Pick up Alpine security fixes released after the base image was built, so the
# scan gate checks what we ship rather than the age of the base tag.
RUN apk upgrade --no-cache

# The app has no dependencies and starts with `node`, so the package managers
# are dead weight at runtime. Removing npm/yarn also drops the node-tar copy
# bundled inside npm, which keeps the image free of its CVEs.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx \
           /opt/yarn-* /usr/local/bin/yarn /usr/local/bin/yarnpkg

COPY package.json server.js ./

# Run as the unprivileged user that ships with the node image.
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1

CMD ["node", "server.js"]
