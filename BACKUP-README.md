# file_uploads — backup info

> Backed up on **2026-12-13** from a Mac that was being reset. This file was added by the backup; it is not part of the original project.

## Where it came from

| | |
|---|---|
| Original location | `/Volumes/code2/Test_files/file_uploads` |
| What it was | your git repo `17g01acs028/fileupload_tes` — local commits and uncommitted changes were saved on a `backup/2026-12-13/…` branch. `main` and your other branches were not touched. |
| Backed up to | [17g01acs028/fileupload_tes](https://github.com/17g01acs028/fileupload_tes) → branch [`backup/2026-12-13/file_uploads`](https://github.com/17g01acs028/fileupload_tes/tree/backup/2026-12-13/file_uploads) |
| Original remote | `17g01acs028/fileupload_tes` (local branch `main`) |

## About the project

**React + TypeScript + Vite** (`ibp-mwalimu-dt-sacco`)

This project was to enable members to view their statements and balances of their loans and accounts from the comfort of their homes..

- **Stack:** Node.js, React, Vite
- **Main languages (files):** SCSS (57), TypeScript (13), CSS (3), JavaScript (2), HTML (1)
- **Files in backup:** 97
- **Project README:** [`README.md`](README.md)

Scripts (from package.json):

```
dev: vite
build: vite build
serve: vite preview
pre-surge-deploy: mv build/index.html build/200.html
deploy: npm run build && npm run pre-surge-deploy && surge ./build sky-files-test.surge.sh
lint: eslint .
lint:fix: eslint --fix
format: prettier --write './**/*.{js,jsx,ts,tsx,css,md,json}'
```

Top-level layout:

```
.gitignore
README.md
build/
eslint.config.js
index.html
package-lock.json
package.json
pnpm-lock.yaml
public/
src/
tsconfig.app.json
tsconfig.json
tsconfig.node.json
tsconfig.paths.json
vite.config.ts
```

## How to restore

```bash
cd "/Volumes/code2/Test_files/file_uploads"   # or a fresh clone of 17g01acs028/fileupload_tes
git fetch origin backup/2026-12-13/file_uploads
git checkout -b restore origin/backup/2026-12-13/file_uploads
```

Then:

- Reinstall dependencies (`npm install`, `flutter pub get`, `pip install -r requirements.txt`, …). `node_modules`, `vendor`, virtualenvs, build output, logs and IDE folders were **not** backed up.
- Copy back any `.env` / key / credential files from the secrets vault (below).

## Secrets removed from this backup

None found.
