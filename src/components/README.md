# Components

Route-level pages remain in `src/pages/` with their existing names. Shared UI
and page sections follow this structure:

```text
src/
├── index.css                         # Tokens and global styles
└── components/
    ├── brand/
    │   └── brand-logo.tsx
    ├── layout/
    │   ├── site-layout.tsx
    │   ├── site-header.tsx
    │   ├── site-header.module.css
    │   ├── landing-footer.tsx
    │   ├── landing-footer.module.css
    │   └── compact-footer.tsx
    ├── button/                       # Reusable button components
    │   ├── glass-button.tsx
    │   └── glass-button.css          # Light and dark glass tokens
    ├── surface/                      # Reusable glass treatment
    │   ├── glass-surface.tsx
    │   └── glass-surface.css
    ├── card/                         # Reusable and feature cards
    ├── form/                         # Form controls and groups
    ├── home/                         # Landing sections
    ├── team/                         # Team-specific sections
    ├── projects/                     # Project-specific sections
    └── blog/                         # Blog-specific sections
```

Global tokens and base styles stay in `src/index.css`. Component-specific
effects belong beside their component in CSS modules or component stylesheets.
Reusable component types live in their category folders; page-specific sections
stay grouped by feature.
