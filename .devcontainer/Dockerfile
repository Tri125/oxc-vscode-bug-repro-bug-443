# https://pnpm.io/docker#adding-pnpm-to-your-own-image
FROM mcr.microsoft.com/devcontainers/base:alpine3.23
COPY --from=ghcr.io/pnpm/pnpm:12.21.0-alpine /opt/pnpm /opt/pnpm

RUN for bin in pnpm pn pnpx pnx; do ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; done