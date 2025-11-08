# Design Guidelines: ReachIQ - AI-Powered Outreach Platform

## Brand Identity
**App Name:** ReachIQ
**Tagline:** "Intelligence meets personalization in every outreach"

## Design Approach
**Selected Approach:** Modern SaaS with data visualization excellence
**Justification:** This is a sophisticated outreach intelligence platform, not just an email tool. The design should convey power, precision, and professionalism while being visually striking and energetic.

**Core Design Principles:**
- **Intelligence-first:** Surface insights and data that demonstrate the platform's research depth
- **Visual energy:** Use gradients, depth, and dynamic elements to feel cutting-edge
- **Trust through polish:** Every detail matters - this represents the user professionally
- **Efficiency at scale:** Support managing dozens of prospects and campaigns simultaneously

## Color Strategy
**Primary Palette:** 
- Primary: Vibrant blue (#3B82F6) - Intelligence, trust, technology
- Accent: Purple gradient (#8B5CF6 to #EC4899) - Creativity, premium feel
- Success: Emerald (#10B981) - Positive outcomes, replies
- Warning: Amber (#F59E0B) - Pending follow-ups
- Destructive: Red (#EF4444) - Rejections, errors

**Usage:**
- Gradients for hero sections, CTAs, and success states
- Depth through layered cards and subtle shadows
- High contrast for data visualization and metrics

## Typography

**Font Family:** Inter (via Google Fonts CDN)
- **Display/Headings:** 700 weight, tight tracking (-0.02em)
- **Body:** 400 weight for reading, 600 for emphasis
- **Metrics/Data:** 600 weight, tabular numbers
- **Code/Email:** Monospace for technical content

**Size Scale:**
- Hero titles: text-4xl (36px)
- Page titles: text-3xl (30px)
- Section headers: text-xl (20px)
- Body text: text-base (16px)
- Small text: text-sm (14px)
- Captions: text-xs (12px)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Tight spacing (p-2, gap-2): Within input groups, icon spacing
- Standard spacing (p-4, gap-4, m-6): Between form fields, card padding
- Section spacing (p-8, py-12): Between major workflow sections
- Page margins (px-16, py-24): Outer container spacing

**Grid Structure:**
- Max container width: max-w-6xl (1152px) centered
- Form layouts: Single column on mobile, strategic 2-column on desktop for input/preview split
- Dashboard/research results: Grid system (grid-cols-1 md:grid-cols-2 lg:grid-cols-3) for prospect cards

## Component Library

### Core Navigation
**Top Navigation Bar:**
- Fixed header with app logo/name (left), user profile/settings (right)
- Progress indicator for multi-step workflow below header
- Clean separation with subtle bottom border

### Forms & Inputs
**Input Fields (Material Design pattern):**
- Floating labels that scale up on focus
- Clear focus states with border emphasis
- Inline validation with helper text
- File upload with drag-drop zone and preview thumbnails

**Key Form Sections:**
1. Resume Upload Zone: Large dropzone with visual feedback
2. Job Details Form: Structured fields for role, company, requirements
3. Prospect Selection: Auto-suggested cards with research snippets

### Data Display

**Prospect Research Cards:**
- Compact cards showing: name, title, company, relevance score
- Expandable sections for LinkedIn activity, projects, social insights
- Visual hierarchy: Name bold, title/company secondary, data tertiary

**Email Preview Panel:**
- Side-by-side layout: editor (left) / preview (right) on desktop
- Live preview that updates as AI generates content
- Subject line prominently displayed with character count
- Collapsible sections for email body, 30-60-90 deck attachment

**Research Data Display:**
- Tabbed interface for different data sources (LinkedIn, News, Social, Projects)
- Bullet-point summaries with source links
- Highlight key personalization opportunities in subtle accent treatment

### Action Components

**Primary CTA Buttons:**
- Large, prominent buttons for main actions: "Generate Email", "Send via Gmail"
- Secondary buttons for: "Edit", "Regenerate", "Save Draft"
- Disabled states with loading spinners during AI processing

**Status Indicators:**
- Real-time research progress: animated progress bar with status text
- Email generation status: "Researching prospect...", "Crafting email...", "Ready to send"
- Success/error notifications as dismissible toasts

### Multi-Step Workflow

**Stepper Component:**
1. Upload Resume → 2. Enter Job Details → 3. Find Decision Maker → 4. Research Prospect → 5. Generate Email → 6. Review & Send

Visual treatment: Numbered circles connected by lines, completed steps checked, current step highlighted

## Images

**Hero Section:** No traditional hero needed - this is a workflow tool, not marketing page
**Avatar/Profile Images:** Circular avatars for prospect cards from LinkedIn/social profiles
**Company Logos:** Small square logos next to company names in prospect cards and email headers
**Visual Placeholders:** Empty state illustrations for "No resume uploaded" and "No prospects found"

## Layout-Specific Guidelines

**Dashboard/Home Screen:**
- Recent drafts list (left 2/3) + quick actions sidebar (right 1/3) on desktop
- Stack vertically on mobile
- Empty state with clear CTA to start new email

**Email Editor Screen:**
- Two-column layout on desktop (min-width: 1024px): Editor panel | Live preview panel
- Single column on tablet/mobile with tabbed toggle between edit/preview
- Sticky action bar at bottom with "Save" and "Send" buttons

**Research Results Screen:**
- Grid of prospect cards (3 columns desktop, 2 tablet, 1 mobile)
- Filters/search bar at top
- Expandable detail modal for deep-dive into prospect research data

## Accessibility & Interactions

- Keyboard navigation for all workflow steps
- Focus trap in modals
- Clear focus indicators (ring-2 with primary treatment)
- Screen reader labels for all icons and image content
- Form validation with accessible error messages