# Get our password checker from a more dependable place

- **Status:** Approved
- **Technical version:** [ADR-2026-12-16-secret-scanner-source.md](ADR-2026-12-16-secret-scanner-source.md)

## What is the problem?

Before any work joins the store, GitHub checks that nobody has left a password or payment key in the code. To do that it downloads a checking tool each time, from a website called Docker Hub. On 16 December 2026 Docker Hub refused the download, so the check could not start and finished work was stuck.

## What are we doing about it?

We will download the same tool, in the same version, from GitHub instead. We compared the two copies and they are identical.

## What changes for people?

Customers notice nothing. The team stops being held up when Docker Hub has a bad day. It costs nothing, and the check is just as strict.

## What could go wrong?

GitHub's own download service could have a fault, and the check would wait until it is back. We will confirm the change works by seeing the check run and pass before anything merges.
