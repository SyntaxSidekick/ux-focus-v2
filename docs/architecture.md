# UX Focus source architecture

`src/app` is the application composition boundary. `App.tsx` is the renderer
entry component; `AppShell.tsx` composes features and owns current application
orchestration. Keep that composition in place unless a focused responsibility
extraction is justified.

## Component ownership

- `src/components/ui/`: application-agnostic primitives, with props/callbacks and
  visual variants. No feature models, business rules, storage or Electron access.
- `src/components/shared/`: UX Focus components actually shared across features.
  A possible future reuse is not sufficient to move a component here.
- `src/features/<feature>/components/`: meaningful product components owned by a
  feature. These may depend on their own feature's domain model.

Create these directories only when an actual responsibility is extracted.
The unused imported library was removed in Phase 2, so there are currently no
used standalone primitives to move. Do not create placeholder components or
reintroduce the library simply to populate the architecture.

Use PascalCase for new/moved React component filenames and descriptive names for
domain modules. Extract for product responsibility, reuse, interaction, substantial
rendering or independently testable behavior; avoid one-component-per-div and
arbitrary layout names. Prefer explicit imports over routine barrel files.

## Dependency direction

Application composition coordinates features. Features depend on their own domain
and shared components/lib. UI primitives must not import features. Shared
components must not reach into feature internals. Features must not depend on
another feature's hooks or domain; coordinate them in app instead. Domain modules
must stay independent of React, UI, storage and platform APIs.

Pure time helpers live in `src/lib/time/`. Phase 3 renderer persistence lives in
`src/lib/storage/`; see [its contract](../src/lib/storage/README.md). Application
code uses that adapter instead of choosing Electron/localStorage directly.
Future audio/platform infrastructure belongs in `src/lib/audio/` and
`src/lib/platform/`, using explicit responsibilities rather than catch-all
utils/helpers files. Those future directories are not created empty.

## Current application composition

- `AppShell.tsx` coordinates the timer, reminder delivery, audio, settings,
  import/export workflow, notices, and feature visibility.
- Schedule parsing lives in `src/features/import-export/import-schedule.mjs`;
  timer behavior lives in `src/features/timer/`; reminder content and timing live
  in `src/features/reminders/`.
- Settings persistence coordination remains in the settings feature. Generic
  storage selection, migration, and unreadable-key tracking belong to
  `src/lib/storage/`.

`src/features/schedule/` owns schedule behavior: `useSchedule`
owns canonical state and intent-based operations, a repository owns schedule
persistence, and feature components own schedule presentation and the add-task
draft. `AppShell` coordinates timer/reminder/import consumers. See
[the schedule contract](../src/features/schedule/README.md).

See [the complete Phase 2 inventory](phase-2-components.md) for each removed file
and its former consumers.
