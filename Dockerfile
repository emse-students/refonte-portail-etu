# Pinned to the same version as `.bun-version`, for the same reason: reproducible
# builds across CI, deploy and this image. Bun was held at 1.3.8 for months because
# 1.3.9+ crashed on the production host - a KVM guest whose CPU lacked AVX, which
# some Bun codegen path silently required. That was a hardware property, not a Bun
# bug: once the host's CPU model was changed to one with AVX/AVX2, 1.4.2 was
# re-verified to boot the actual production build cleanly. 1.4.5 (2026-12-17) was not re-booted on
# that host: it advertises avx and avx2, and Bun 1.4.5 already serves other services there. See
# docs/wiki/deployment.md.
FROM oven/bun:1.4.5 AS build
WORKDIR /app

# The whole tree is needed before `bun install`, not just the lockfile: `prepare`
# runs `paraglide:compile` (reads ./messages and ./project.inlang), and skipping
# straight to a lockfile-only layer would run it against a source tree that isn't
# there yet.
COPY . .
RUN bun install --frozen-lockfile
RUN bunx --bun svelte-kit sync && bun run build

FROM oven/bun:1.4.5-slim AS runtime
WORKDIR /home/bun/app

# The security updates the distribution has published since the base image was built (openssl,
# libc, zlib ...): the base is rebuilt rarely and carries the packages of its build day. It also
# makes the image scan read what this file builds, not the base.
RUN apt-get update && apt-get upgrade -y --no-install-recommends && rm -rf /var/lib/apt/lists/*

# @sveltejs/adapter-bun's output is self-contained (everything is bundled at build
# time - see package.json, which has no runtime `dependencies`), so the image
# only needs the build output and the Bun binary, never node_modules.
COPY --from=build --chown=bun:bun /app/build ./build

USER bun
ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000

CMD ["bun", "./build/index.js"]
