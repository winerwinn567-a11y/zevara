# GitHub Actions startup probe

This diagnostic branch verifies that GitHub can admit a minimal GitHub-hosted runner job.

- Probe workflow: `.github/workflows/actions-startup-probe.yml`
- Result on 2026-12-10 20:52 UTC: successful; one job and all three steps completed.
- This file exists only to make the temporary pull request exercise the three repository pull-request CI workflows.
- No application code, production configuration, or Supabase resources are changed.
