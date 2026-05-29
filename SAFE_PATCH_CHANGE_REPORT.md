# Yard Loop Safe Patch Change Report

Base file used: `Yard_Loop_SAFE_Responsive_Homepage_Polish(1).zip`

## What changed

- Reworded the brand direction around: **Your Home Exterior. Fully Handled.**
- Public navigation now supports **Home** and **Get My Plan**.
- Replaced public-facing estimator wording with a softer **Get My Plan** flow.
- Added admin-controlled **Get My Plan Page Mode**:
  - `custom` = soft custom plan request page
  - `instant` = instant estimator calculator
  - `hidden` = hides the plan request function
- Replaced acreage-style customer buttons with property-style buttons:
  - Small Property
  - Standard Property
  - Large Property
  - Estate Property
- Separated customer wording between base property plan and optional add-on services.
- Added **Snow & Ice Protection** to the public service direction, estimator/service bank, legal terms, and contractor standards.
- Added hidden future-service options to the estimator service bank so they can be toggled on later in admin.
- Added an admin-editable contractor tab with snow-removal contractor rules.
- Added service-card visibility toggles.
- Kept the existing Vercel Blob/admin/save system intact.
- Kept lead routes, upload routes, deployment files, and package structure intact.

## Build check

`npm run build` completed successfully.

The only build warning was that Google Fonts could not be downloaded inside the sandbox. This is normal in this environment and is not a code/deployment failure.

## Important note

This patch includes a safe content migration so that if Vercel Blob already has an older saved CMS version, the new Get My Plan / service bank / snow sections can still appear while preserving uploaded images and core brand settings where practical.
