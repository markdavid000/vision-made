# ADR-2026-12-16: Download the secret scanner from GitHub's registry

- **Status:** Approved
- **Approved by:** (MarkDavid, 16th Dec 2026)
- **Companion:** [ADR-2026-12-16-secret-scanner-source-for-dummies.md](ADR-2026-12-16-secret-scanner-source-for-dummies.md)

## Context

The `secrets` job in `.github/workflows` runs gitleaks v8.30.1 from a container image. Every run downloads the image from Docker Hub without logging in.

On 16 December 2026 Docker Hub refused all five attempts on pull request #7, with `429 Too Many Requests` and `authentication required`. The scanner never started. The `quality` gate needs every job to pass, so the pull request could not merge although the other jobs were green. The 11 runs before it passed with the same workflow.

The gitleaks project publishes the same image on GitHub's registry, `ghcr.io/gitleaks/gitleaks`. For v8.30.1 both registries return the same digest: `sha256:c00b6bd0aeb3071cbcb79009cb16a60dd9e0a7c60e2be9ab65d25e6bc8abbb7f`.

## Options considered

### Keep Docker Hub and rerun when it fails

No change and no cost. Any Docker Hub fault blocks every merge again.

### Log in to Docker Hub

Raises the download limit. It needs an account and a stored password, and still depends on Docker Hub being up.

### Download from GitHub's registry

One line changes. The scanner, its version and its rules stay the same. The job already depends on GitHub to run, so no new company is involved.

## Decision

Replace `zricethezav/gitleaks:v8.30.1` with `ghcr.io/gitleaks/gitleaks:v8.30.1` in the `secrets` job. Nothing else in the workflow changes, and the job stays required.

## Diagram

```
before:  secrets job ── download ──► Docker Hub ──► gitleaks v8.30.1 ──► scan every commit
after:   secrets job ── download ──► GitHub     ──► gitleaks v8.30.1 ──► scan every commit
```

## Consequences

- A Docker Hub fault no longer blocks the secrets check.
- A fault in GitHub's registry still would.
- The Docker Hub reference is removed. There is no second path.
- No packages added or removed. No cost.

## Verification

- The `secrets` job on pull request #7 downloads the image, scans the commits and passes.
- Its log shows the number of commits scanned, so a pass means the scan ran.
