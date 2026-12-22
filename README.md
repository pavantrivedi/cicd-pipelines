<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/header-dark.svg">
  <img src="docs/assets/header.svg" alt="cicd-pipelines" width="100%">
</picture>

[![ci](https://github.com/pavantrivedi/cicd-pipelines/actions/workflows/ci.yml/badge.svg)](https://github.com/pavantrivedi/cicd-pipelines/actions/workflows/ci.yml)
[![release](https://img.shields.io/github/v/release/pavantrivedi/cicd-pipelines)](https://github.com/pavantrivedi/cicd-pipelines/releases)
![license](https://img.shields.io/badge/license-MIT-blue)

One pipeline design, implemented three ways: **GitHub Actions** (reusable workflow), **Jenkins** and **Azure Pipelines**. The rule is the same in each: nothing reaches the registry unless it passes tests and a vulnerability scan.

## Pipeline

```mermaid
flowchart LR
    PR[Pull request] --> T[Unit tests]
    T --> B[Build candidate image]
    B --> S{Trivy scan<br/>HIGH / CRITICAL}
    S -->|findings| F[Fail build]
    S -->|clean| P{On main?}
    P -->|no| Done[Stop: PR check passes]
    P -->|yes| R[Push to registry<br/>sha + latest tags]
```

## What is here

| Path | Purpose |
|---|---|
| `.github/workflows/docker-build-scan-push.yml` | **Reusable workflow** (`workflow_call`): build, scan, then push to GHCR. Any repo can call it. |
| `.github/workflows/ci.yml` | Calls the reusable workflow for the demo app after unit tests |
| `templates/Jenkinsfile` | Declarative Jenkins pipeline with the same stages |
| `templates/azure-pipelines.yml` | Azure Pipelines equivalent, pushing to ACR |
| `examples/node-app/` | Tiny Node.js service with tests and a non-root Dockerfile |

## Design choices

- **Scan before push.** The image is built locally (`load: true`), scanned, and only then pushed. A vulnerable image never lands in the registry.
- **Least privilege.** Workflows default to `contents: read`; only the image job gets `packages: write`, and only the push step uses it.
- **No long-lived registry secrets.** GHCR login uses the short-lived `github.token`.
- **Fast feedback.** Layer caching through the GitHub Actions cache means the push step reuses the layers built for the scan.
- **Non-root, health-checked container.** The Dockerfile runs as `node` and defines a `HEALTHCHECK`.
- **Pinned action versions** (major tags). Next step is pinning by commit SHA with Dependabot updates.

## Use the reusable workflow from another repo

```yaml
jobs:
  image:
    permissions:
      contents: read
      packages: write
    uses: pavantrivedi/cicd-pipelines/.github/workflows/docker-build-scan-push.yml@v1.0.0
    with:
      image-name: your-user/your-image   # lowercase
      context: .
      push: ${{ github.ref == 'refs/heads/main' }}
```

## Run the demo locally

```bash
cd examples/node-app
node --test                      # unit tests
docker build -t demo .
docker run --rm -p 3000:3000 demo
curl localhost:3000/healthz      # {"status":"ok"}
```

## Roadmap

- [ ] Add a deploy stage (Helm upgrade to a Kubernetes cluster) with environment approvals
- [ ] SBOM generation and image signing with cosign
- [ ] Dependabot for action and base-image updates

## Contributing

Issues and pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) lists the checks to run
locally, [SECURITY.md](SECURITY.md) explains how to report a vulnerability privately, and
[CHANGELOG.md](CHANGELOG.md) records what changed in each release.

## License

MIT
