# Content guide

The initial content lives in `src/data.ts` and is typed.

## Add a project
Add a `Project` object to the `projects` array. Use a URL-safe slug, display name, description, status, stack, overview and current-focus items.

## Add an engineering note
Add a `Report` object to `reports`. Every report has its own slug and category, and its `project` value connects it to a project page.

Categories: Bug Report, Optimization, Code Review, Development Log, Architecture.

Recommended structure: Problem → Investigation → Solution → Before/after code → Lesson.

## Current limitation
This first version uses local typed content. It does not yet include authentication, a database, image uploads, or a publishing dashboard. A secure authoring workflow should be implemented as a separate CMS milestone.