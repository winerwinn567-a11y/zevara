# CI workflow triggers

The D1.3 verification workflows run on pull requests to `main`, can be started manually with `workflow_dispatch`, and also run on pushes to `work/**` branches.

The work-branch push trigger is intentional: it lets contributors validate feature branches directly before opening or updating a pull request. The companion test `actions-workflow-dispatch.test.js` guards these settings.
