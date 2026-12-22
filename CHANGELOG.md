# Changelog

All notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

- The Azure Pipelines template installs a pinned Trivy release verified against its published checksums, instead of piping an install script from Trivy's `main` branch into `sh`.
- Node.js 26 everywhere: demo image, CI test job, and the Jenkins and Azure Pipelines templates.
- README example pins the reusable workflow to `v1.0.0`.
- The demo image applies Alpine security updates at build time; the scan gate had caught a new busybox HIGH finding.
- Header image, this changelog and Dependabot configuration.

## [1.0.0] - 2026-12-16

First tagged release. See the [release notes](https://github.com/pavantrivedi/cicd-pipelines/releases/tag/v1.0.0).

[Unreleased]: https://github.com/pavantrivedi/cicd-pipelines/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/pavantrivedi/cicd-pipelines/releases/tag/v1.0.0
