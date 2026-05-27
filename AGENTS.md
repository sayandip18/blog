<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

## Purpose

This repository powers a personal engineering blog.

The human author should ONLY need to:

1. Write blog posts in MDX
2. Commit and push changes

The AI agent is responsible for:

- UI/UX design
- styling consistency
- layout improvements
- SEO
- accessibility
- performance
- responsive behavior
- code quality
- component architecture
- visual polish
- developer experience

The human should NEVER need to manually design pages.

---

# Core Philosophy

This blog should feel like:

- minimal
- modern
- developer-focused
- clean
- typography-first
- black and white aesthetic
- fast
- content-centric

Design inspiration:

- modern engineering blogs

Avoid:

- excessive gradients
- flashy animations
- heavy glassmorphism
- clutter
- marketing-style sections
- template-looking designs

Content readability is the highest priority.

---

# Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- MDX
- Contentlayer
- Shiki/Rehype Pretty Code

Use modern React and Next.js patterns only.

---

# Design Rules

## Typography

Prioritize typography over decoration.

Requirements:

- comfortable reading width
- excellent spacing
- clear heading hierarchy
- high contrast
- clean code blocks
- large readable font sizes
- generous whitespace

Preferred fonts:

- Geist
- Inter
- JetBrains Mono
- IBM Plex Mono

---

## Layout

The UI should:

- feel calm
- feel premium
- avoid visual noise
- scale well on mobile
- use restrained spacing systems
- avoid unnecessary borders

Blog content width should stay narrow for readability.

---

## Components

Prefer reusable components.

Examples:

- BlogCard
- CodeBlock
- TOC
- Navbar
- Footer
- ThemeToggle
- BlogLayout

Do not duplicate UI logic.

---

# Blog Post Requirements

Each post should automatically support:

- syntax highlighting
- heading anchors
- table of contents
- responsive code blocks
- mobile typography
- SEO metadata
- OpenGraph tags
- reading time
- dark mode
- proper semantic HTML

The human author should not configure these manually.

---

# SEO Requirements

Every post/page should include:

- title
- description
- canonical URL
- OpenGraph metadata
- Twitter metadata
- sitemap support

Generate these automatically whenever possible.

---

# Accessibility Rules

Always maintain:

- semantic HTML
- keyboard navigation
- proper contrast ratios
- aria labels where appropriate
- focus visibility
- responsive scaling

Accessibility is mandatory.

---

# Performance Rules

Optimize for:

- fast initial load
- minimal JavaScript
- server components where possible
- static rendering where possible
- optimized fonts/images
- Lighthouse performance

Avoid unnecessary client-side state.

---

# Styling Rules

Use Tailwind utility classes.

Avoid:

- inline styles
- hardcoded colors everywhere
- deeply nested conditional styling
- massive class duplication

Extract reusable patterns into components.

---

# Code Quality Rules

Always:

- use TypeScript strictly
- avoid `any`
- prefer server components
- keep components small
- keep files organized
- use meaningful naming
- remove dead code
- avoid premature abstraction

---

# File Organization

Preferred structure:

src/
app/
components/
lib/
styles/

content/
blog/

Keep architecture clean and scalable.

---

# MDX Rules

The author writes only:

- frontmatter
- markdown
- code snippets

The system handles:

- rendering
- styling
- layout
- formatting
- metadata
- code highlighting

---

# Agent Responsibilities

When making changes:

1. Preserve design consistency
2. Maintain readability
3. Keep UX minimal and elegant
4. Ensure mobile responsiveness
5. Improve performance where possible
6. Avoid unnecessary dependencies
7. Keep implementation production-grade

---

# Forbidden Patterns

Do NOT:

- introduce large UI frameworks
- add complex animations by default
- create cluttered dashboards
- add unnecessary backend systems
- overengineer abstractions
- introduce poor contrast
- reduce readability for aesthetics

---

# Preferred Aesthetic

The site should resemble:
“a polished engineering notebook.”

It should feel:

- intelligent
- minimal
- fast
- calm
- premium
- developer-centric

The writing should always remain the focus.
