# CompanySite Enhancement Plan

**Goal:** Make m3mm.net the best company site - clear process, strong visual impact, comprehensive excellence

**Focus Areas:**
1. Process explanation (how working with M3MM works)
2. Visual impact (dynamic, creative, memorable)
3. Full site improvements (homepage, /websites, key pages)

---

## Phase 1: Homepage - First Impression

### 1.1 Add Process Section
**Location:** After hero, before services
**Content:**
- "How we work" section with 4-step process
- Visual timeline or step cards
- Clear timeline: Discovery → Scope → Build → Handoff
- Each step with time estimate and deliverable

**Components:**
- `Process.astro` - new component
- Steps: Consultation (free) → Scope (24-48h) → Build (1-3 weeks) → Handoff (code + training)

### 1.2 Add Social Proof Section
**Location:** After services, before selected work
**Content:**
- Client logos (Aries, Big7, others)
- Key metrics (sites deployed, time to first quote, client retention)
- 2-3 standout testimonials
- "Trusted by Atlanta businesses since 2024"

**Components:**
- `SocialProof.astro` - new component
- Metrics grid with animated counters
- Testimonial cards with client photos/avatars

### 1.3 Enhance Hero Visual Impact
**Current:** KineticTrack animation + manifesto
**Additions:**
- Scroll-triggered text reveals
- Parallax depth on manifesto
- Gradient mesh background (subtle)
- Better mobile animation performance

---

## Phase 2: /websites - Revenue Funnel

### 2.1 Add Process Before Services
**Location:** After TwoDoor, before Proof
**Content:**
- "How a custom site gets built" - specific to websites
- Timeline: Free review → Quote → Design → Build → Launch
- Visual timeline with icons

### 2.2 Enhance Case Studies
**Current:** Aries + Big7 with videos/stills
**Additions:**
- More visual impact on case study cards
- Before/after comparison (if available)
- Process summary (how we solved it)
- Outcome metrics (traffic, leads, time to quote)

### 2.3 Add FAQ Above Intake
**Location:** Before Intake form
**Content:**
- Top 5 questions from actual prospects
- Accordion-style expand/collapse
- "Have a different question?" link to contact

---

## Phase 3: New Sections/Pages

### 3.1 Create /process Page
**Dedicated page** explaining the full M3MM process
- Deep dive into each phase
- Example timeline for different project types
- What to expect at each milestone
- Client responsibilities vs M3MM responsibilities

### 3.2 Create /case-studies Page
**All case studies** in one place
- Filter by industry/size
- Before/after gallery
- Client testimonials
- Outcomes dashboard

### 3.3 Enhance /contact Page
**Current:** Basic form
**Additions:**
- Multiple contact methods (email, phone, Cal.com)
- Response time expectations
- What to include in your message
- Alternative intake (schedule a call vs send details)

---

## Phase 4: Visual Impact System

### 4.1 Animation Library
- Scroll-triggered reveals (already have `wireReveals`)
- Add more: fade-up, slide-in, scale-up
- Stagger animations for lists/grids
- Hover micro-interactions on all cards

### 4.2 Visual Elements
- Gradient mesh backgrounds (subtle, brand colors)
- SVG decorative elements (circuit patterns, orbital rings)
- Better typography hierarchy
- Consistent spacing system

### 4.3 Mobile Optimization
- Test at 375px first
- Touch-friendly targets (44px minimum)
- Simplified animations on mobile
- Performance budgets

---

## Phase 5: Trust & Credibility

### 5.1 Add Trust Signals
- "Sites deployed" counter
- "Average response time" badge
- "100% code ownership" guarantee
- Security/privacy commitment

### 5.2 Client Showcase
- Client logo grid (where permitted)
- Industry diversity badge
- Geography badge (Atlanta + remote)

### 5.3 Guarantees/Commitments
- Response time SLA
- Revision policy
- Code ownership guarantee
- Post-launch support window

---

## Execution Order

1. **Phase 1.1** - Process section on homepage (high impact, clear value)
2. **Phase 1.2** - Social proof section (credibility)
3. **Phase 2.1** - Process on /websites (revenue path)
4. **Phase 4.1** - Animation library enhancements (visual impact)
5. **Phase 2.3** - FAQ on /websites (conversion)
6. **Phase 3.1** - Dedicated /process page (depth)
7. **Phase 1.3** - Hero visual refinements (polish)
8. **Phase 5** - Trust signals (credibility)
9. **Phase 3.2-3.3** - Additional pages (completeness)

---

## Success Metrics

- Time on page increase
- Scroll depth improvement
- /websites funnel conversion
- Contact form submissions
- /process page engagement
- Mobile performance (Lighthouse scores)
