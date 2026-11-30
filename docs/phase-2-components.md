# Phase 2 component inventory

All 49 files were parsed and inspected. Import/re-export/require edges were resolved from src/main.tsx; none is production-reachable. Searches across source, tests, Electron, scripts and build configuration found no external consumers or dynamic component loaders. Eleven files have only unused-library importers; 38 have no importers. None is feature-owned or genuinely shared UX Focus UI. All were removed; none moved. Tailwind scanned these files for utility candidates: a CSS build input, not component usage.

| Old file under src/app/components | Classification | Importers (all unused) | Decision |
| --- | --- | --- | --- |
| ui/accordion.tsx | Generic UI primitive/composition | None | Remove |
| ui/alert-dialog.tsx | Generic UI primitive/composition | None | Remove |
| ui/alert.tsx | Generic UI primitive/composition | None | Remove |
| ui/aspect-ratio.tsx | Generic UI primitive/composition | None | Remove |
| ui/avatar.tsx | Generic UI primitive/composition | None | Remove |
| ui/badge.tsx | Generic UI primitive/composition | None | Remove |
| ui/breadcrumb.tsx | Generic UI primitive/composition | None | Remove |
| ui/button.tsx | Generic UI primitive/composition | alert-dialog.tsx, calendar.tsx, carousel.tsx, pagination.tsx, sidebar.tsx | Remove |
| ui/calendar.tsx | Generic UI primitive/composition | None | Remove |
| ui/card.tsx | Generic UI primitive/composition | None | Remove |
| ui/carousel.tsx | Generic UI primitive/composition | None | Remove |
| ui/chart.tsx | Generic UI primitive/composition | None | Remove |
| ui/checkbox.tsx | Generic UI primitive/composition | None | Remove |
| ui/collapsible.tsx | Generic UI primitive/composition | None | Remove |
| ui/command.tsx | Generic UI primitive/composition | None | Remove |
| ui/context-menu.tsx | Generic UI primitive/composition | None | Remove |
| ui/dialog.tsx | Generic UI primitive/composition | command.tsx | Remove |
| ui/drawer.tsx | Generic UI primitive/composition | None | Remove |
| ui/dropdown-menu.tsx | Generic UI primitive/composition | None | Remove |
| ui/form.tsx | Generic UI primitive/composition | None | Remove |
| ui/hover-card.tsx | Generic UI primitive/composition | None | Remove |
| ui/input-otp.tsx | Generic UI primitive/composition | None | Remove |
| ui/input.tsx | Generic UI primitive/composition | sidebar.tsx | Remove |
| ui/label.tsx | Generic UI primitive/composition | form.tsx | Remove |
| ui/menubar.tsx | Generic UI primitive/composition | None | Remove |
| ui/navigation-menu.tsx | Generic UI primitive/composition | None | Remove |
| ui/pagination.tsx | Generic UI primitive/composition | None | Remove |
| ui/popover.tsx | Generic UI primitive/composition | None | Remove |
| ui/progress.tsx | Generic UI primitive/composition | None | Remove |
| ui/radio-group.tsx | Generic UI primitive/composition | None | Remove |
| ui/resizable.tsx | Generic UI primitive/composition | None | Remove |
| ui/scroll-area.tsx | Generic UI primitive/composition | None | Remove |
| ui/select.tsx | Generic UI primitive/composition | None | Remove |
| ui/separator.tsx | Generic UI primitive/composition | sidebar.tsx | Remove |
| ui/sheet.tsx | Generic UI primitive/composition | sidebar.tsx | Remove |
| ui/sidebar.tsx | Generic sidebar composition; cookie preference | None | Remove |
| ui/skeleton.tsx | Generic UI primitive/composition | sidebar.tsx | Remove |
| ui/slider.tsx | Generic UI primitive/composition | None | Remove |
| ui/sonner.tsx | Generic theme/toast integration | None | Remove |
| ui/switch.tsx | Generic UI primitive/composition | None | Remove |
| ui/table.tsx | Generic UI primitive/composition | None | Remove |
| ui/tabs.tsx | Generic UI primitive/composition | None | Remove |
| ui/textarea.tsx | Generic UI primitive/composition | None | Remove |
| ui/toggle-group.tsx | Generic UI primitive/composition | None | Remove |
| ui/toggle.tsx | Generic UI primitive/composition | toggle-group.tsx | Remove |
| ui/tooltip.tsx | Generic UI primitive/composition | sidebar.tsx | Remove |
| ui/use-mobile.ts | Generic responsive hook | sidebar.tsx | Remove |
| ui/utils.ts | Generic class-name helper | accordion.tsx, alert-dialog.tsx, alert.tsx, avatar.tsx, badge.tsx, breadcrumb.tsx, button.tsx, calendar.tsx, card.tsx, carousel.tsx, chart.tsx, checkbox.tsx, command.tsx, context-menu.tsx, dialog.tsx, drawer.tsx, dropdown-menu.tsx, form.tsx, hover-card.tsx, input-otp.tsx, input.tsx, label.tsx, menubar.tsx, navigation-menu.tsx, pagination.tsx, popover.tsx, progress.tsx, radio-group.tsx, resizable.tsx, scroll-area.tsx, select.tsx, separator.tsx, sheet.tsx, sidebar.tsx, skeleton.tsx, slider.tsx, switch.tsx, table.tsx, tabs.tsx, textarea.tsx, toggle-group.tsx, toggle.tsx, tooltip.tsx | Remove |
| uxfocus/ImageWithFallback.tsx | Generic image fallback; no feature dependency | None | Remove |

## Direct dependencies removed

These 39 packages were imported by removed files and have no remaining source, test, script or build-configuration references. npm retains transitive copies required by other packages. Unrelated unused dependencies were left outside this cleanup. React, React DOM, lucide-react, Electron and CSS/build tooling remain.

- `@radix-ui/react-accordion`
- `@radix-ui/react-alert-dialog`
- `@radix-ui/react-aspect-ratio`
- `@radix-ui/react-avatar`
- `@radix-ui/react-checkbox`
- `@radix-ui/react-collapsible`
- `@radix-ui/react-context-menu`
- `@radix-ui/react-dialog`
- `@radix-ui/react-dropdown-menu`
- `@radix-ui/react-hover-card`
- `@radix-ui/react-label`
- `@radix-ui/react-menubar`
- `@radix-ui/react-navigation-menu`
- `@radix-ui/react-popover`
- `@radix-ui/react-progress`
- `@radix-ui/react-radio-group`
- `@radix-ui/react-scroll-area`
- `@radix-ui/react-select`
- `@radix-ui/react-separator`
- `@radix-ui/react-slider`
- `@radix-ui/react-slot`
- `@radix-ui/react-switch`
- `@radix-ui/react-tabs`
- `@radix-ui/react-toggle`
- `@radix-ui/react-toggle-group`
- `@radix-ui/react-tooltip`
- `class-variance-authority`
- `clsx`
- `cmdk`
- `embla-carousel-react`
- `input-otp`
- `next-themes`
- `react-day-picker`
- `react-hook-form`
- `react-resizable-panels`
- `recharts`
- `sonner`
- `tailwind-merge`
- `vaul`

The existing vite.config.zip is an archive, not a runtime/build input; its historical copies are not live consumers. It was left untouched. Backups and the machine-readable inventory are retained under ignored .cache/phase2-baseline. No saved user data was deleted.

## Validation

- Complete suite: 27 Node tests pass; all 13 Electron popup cases pass at both 320px and 420px.
- Production and Docker builds pass. Existing boolean-package deprecation warning remains.
- App.tsx is byte-for-byte unchanged from the Phase 2 baseline.
- Twelve before/after Electron screenshot pairs match pixel-for-pixel: schedule, settings and add-task states across all four themes at a 332 x 736 viewport, using a fixed clock and isolated fixture data. Screenshots/results are in .cache/phase2-baseline.
- CSS output falls from 99.93 kB to 32.44 kB because unused files no longer contribute Tailwind candidates; CSS source files are unchanged.
- No remaining lockfile package versions changed. No TypeScript configuration was introduced.
