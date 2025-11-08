# Design Guidelines: OutreachIQ - AI-Powered Cold Email Outreach Platform

## Brand Identity
**App Name:** OutreachIQ  
**Tagline:** "Intelligence meets personalization in every outreach"  
**Design Philosophy:** Sophisticated SaaS dashboard that radiates power and precision through bold visuals, rich data displays, and confident design choices.

## Design Approach
**Selected System:** Material Design principles with custom premium enhancements  
**Justification:** Information-dense dashboard requires structured component patterns and strong visual hierarchy. Material's elevation system and data display patterns suit campaign management, while custom gradients and bold typography inject energy and premium feel.

**Core Principles:**
- **Intelligence-first:** Surface insights prominently - make the AI's work visible and impressive
- **Dashboard-centric:** Everything accessible from comprehensive central command center
- **Visual confidence:** Bold gradients, strong typography, vibrant accent usage
- **Information density:** Maximize data visibility without overwhelming users

## Typography
**Primary Font:** Inter (Google Fonts CDN)
- **Headings:** 700 weight, -0.02em tracking for display, text-3xl to text-4xl
- **Subheadings:** 600 weight, text-xl
- **Body:** 400 weight, text-base (16px)
- **Data/Metrics:** 600 weight tabular numbers, text-lg
- **Labels:** 500 weight, text-sm

## Layout System
**Spacing Primitives:** Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24
- Dense spacing (gap-2, p-4): Dashboard cards, stat grids
- Standard (p-6, gap-6): Form sections, modal content
- Section breaks (py-12, px-16): Major dashboard regions
- Container max-width: max-w-7xl for dashboard, max-w-6xl for workflows

## Component Library

### Dashboard Layout
**Main Dashboard Structure:**
- **Top Nav Bar:** Logo left, global search center, notifications + profile right, fixed with subtle shadow
- **Sidebar (240px):** Primary navigation - Campaigns, Prospects, Email Templates, Analytics, Settings
- **Main Content Area:** 3-column metric summary cards (Sent/Opened/Replied), followed by tabbed sections
- **Campaign Cards Grid:** grid-cols-1 md:grid-cols-2 lg:grid-cols-3, each card showing: campaign name, prospect count, open rate gauge, next action button
- **Activity Feed Sidebar:** Recent opens, replies, and scheduled sends with timestamps

### Data Visualization Components
**Metric Cards:**
- Large numbers (text-3xl, 700 weight) with trend indicators (↑↓ arrows in success/destructive treatment)
- Subtle gradient backgrounds on high-performing metrics
- Compact layout: icon left, metric center, delta right

**Progress/Status Indicators:**
- Circular progress rings for email open rates (0-100%)
- Linear bars for campaign completion status
- Color-coded: success (green), warning (amber), neutral (blue), destructive (red)

**Prospect List Table:**
- Sortable columns: Name, Company, Title, Status, Last Contact, Next Action
- Row expansion shows mini research summary and email preview
- Inline actions: Edit, Send, Archive icons
- Alternating row backgrounds for scannability

### Email Workflow Components
**Email Editor:**
- Split view desktop: Editor (60%) | Live Preview (40%)
- Floating toolbar: AI suggestions button, personalization tag dropdown, formatting
- Subject line input with character counter and open rate prediction
- Attachment manager for decks/resumes with thumbnail previews

**Research Panel:**
- Expandable accordion sections: LinkedIn Activity, Recent News, Portfolio/Projects, Social Insights
- Each insight tagged with source icon and timestamp
- "Use in Email" quick-action buttons to inject personalization

### Forms & Inputs
**Input Fields:**
- Material-style floating labels that animate on focus
- Inline validation with icon indicators (✓ success, ⚠ warning)
- Multi-select dropdowns for prospect tags with chip display
- Rich text editor for email templates with variable insertion

### Navigation & Actions
**Primary Actions:**
- Large gradient buttons (blue→purple) for "Generate Email", "Launch Campaign"
- Secondary outlined buttons for "Save Draft", "Schedule"
- Icon-only actions in tight spaces (tables, cards)

**Multi-Step Workflow Stepper:**
1. Upload Resume → 2. Job Details → 3. Find Prospects → 4. Research → 5. Generate → 6. Review → 7. Send
Connected circles with progress line, completed steps with checkmarks

## Images & Visual Assets
**No Traditional Hero:** This is a dashboard-first application, not a marketing landing page  
**Profile/Company Images:**
- Circular prospect avatars (48px) in cards and lists from LinkedIn
- Square company logos (32px) next to company names
- Placeholder avatars with initials for missing images

**Empty States:**
- Illustration for "No campaigns yet" with prominent "Create Campaign" CTA
- "No prospects found" with suggestions to adjust filters
- Use modern line-art illustrations, not photographs

**Icon Library:** Heroicons via CDN for consistent UI icons throughout

## Accessibility
- High contrast ratios for all text (WCAG AA minimum)
- Keyboard navigation for all dashboard interactions
- Focus indicators (ring-2 ring-blue-500) on interactive elements
- Screen reader labels for data visualizations and metric cards
- Form error messages with aria-live regions

## Special Considerations
**Information Density:**
- Dashboard uses compact spacing (gap-4, p-4) to fit maximum data
- Expandable sections prevent overwhelming single view
- Filters collapse to icons on smaller viewports
- Tables paginate at 25 rows with jump-to-page controls

**Real-time Updates:**
- Toast notifications for campaign status changes (top-right stack)
- Live updating metrics when emails are opened/replied
- Subtle pulse animation on new activity items