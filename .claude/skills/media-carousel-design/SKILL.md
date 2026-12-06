---
name: media-carousel-design
description: "Designs an editable carousel template and its exported slides when a swipe post or carousel series is needed. Use this skill whenever the user mentions carousel, slides post, Instagram / LinkedIn carousel, swipe post, educational post, template series."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: media
  category: social
  use-when: "carousel, slides post, Instagram / LinkedIn carousel, swipe post, educational post, template series"
  inputs: "topic and copy (marketing / brief), BRAND.md, platform, number of slides"
  output: "editable template (Figma or HTML/SVG) + exported slides + export list"
  last-checked: 2026-11-13
---

# Carousel design

## Purpose
Build on-brand carousels that read well on mobile and can be reused.

## When to Use
- Use when: an Instagram / LinkedIn carousel or swipe post.
- Use when: a reusable template series.
- Do **not** use when: a video is needed – use `media-short-video-script`.

## Inputs & Prerequisites
- **Target:** topic and copy (marketing / brief), BRAND.md, platform, number of slides.
- **Required Tools / Env:** Figma connector when available, else HTML/SVG rendered to PNG / PDF.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read BRAND.md and the copy from the brief (or marketing).

### 2. Analyze
#### Structure
1. **Slide 1 – cover**: big promise or question, 6–10 words, strong contrast; a visual cue to swipe.
2. **Slides 2…n-1 – one idea per slide**: title + max ~25 words or one visual; same grid and margins on every slide.
3. **Last slide – CTA**: save / share / comment / link in bio, plus brand sign-off.

#### Steps
1. Build a master template (grid, type scale, colours, logo spot, page counter) from BRAND.md; then fill slides.
2. Sizes: Instagram portrait 1080×1350 (4:5) is the usual choice; LinkedIn documents are uploaded as PDF –
   **verify the current specs on the platform's help pages before export** and note the date.
3. Readability: minimum ~28 px body text at 1080 px wide, contrast per WCAG AA, nothing important in the outer margins.
4. Export PNG/JPG (Instagram) or one PDF (LinkedIn); name files `<client>-<topic>-<nn>.png`.
5. Alt text for each slide in the usage notes.

### 3. Execute
- Produce the result with `assets/output-template.md` – editable template (Figma or HTML/SVG) + exported slides + export list.

### 4. Verify
- [ ] Sizes match the platform specs checked on the date noted.
- [ ] Text is legible and contrast meets WCAG AA.
- [ ] Alt text for each slide.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** editable template (Figma or HTML/SVG) + exported slides + export list
- **Next Steps:** what to do next and who does it
