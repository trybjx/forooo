# Design Guidelines: Foro Estilo 4chan

## Design Approach
**Reference-Based:** Modern interpretation of classic imageboard aesthetics (4chan, 2chan) with improved usability for younger users. Focus on functional minimalism with subtle contemporary touches.

## Core Design Principles
1. **Information Density First:** Maximize content visibility while maintaining readability
2. **Anonymous Identity:** Visual indicators for anonymity without overwhelming the interface
3. **Thread Hierarchy:** Clear visual distinction between original posts (OP) and replies
4. **Speed & Efficiency:** Fast scanning and navigation patterns

## Color Palette

**Light Mode (Primary):**
- Background: 240 5% 96% (soft white)
- Surface/Cards: 0 0% 100% (pure white)
- Text Primary: 220 13% 18% (dark blue-gray)
- Text Secondary: 220 9% 46% (medium gray)
- Accent/Links: 211 100% 50% (bright blue)
- Borders: 220 13% 91% (light gray)
- OP Highlight: 142 52% 96% (pale green tint)

**Dark Mode:**
- Background: 220 13% 12% (deep charcoal)
- Surface/Cards: 220 13% 16% (dark gray)
- Text Primary: 210 17% 98% (off-white)
- Text Secondary: 220 9% 70% (light gray)
- Accent/Links: 211 100% 65% (bright blue)
- Borders: 220 13% 25% (dark border)
- OP Highlight: 142 35% 18% (dark green tint)

## Typography
- **Primary Font:** 'Inter' or system-ui for clean readability
- **Monospace:** 'Courier New' or 'Consolas' for post IDs, timestamps
- **Sizes:** Title (20px/500), Body (14px/400), Meta (12px/400)
- **Line Height:** 1.5 for post content, 1.3 for metadata

## Layout System
**Spacing Units:** Consistent use of 2, 4, 8, 12, 16 units
- Thread list: 4-unit gaps between items
- Post padding: 12-unit internal spacing
- Board sections: 16-unit vertical rhythm
- Reply indentation: 8-unit left margin

## Component Library

### Navigation
- Top horizontal bar with board tabs
- Sticky header at 60px height
- Board selector dropdown
- Simple breadcrumb trail (Board > Thread)

### Thread List
- Compact card design with OP preview
- Left: Thumbnail (60x60) if image attached
- Center: Title (bold), truncated preview text (2 lines), metadata row
- Right: Reply count badge, last activity timestamp
- Hover state: subtle background tint

### Thread View (OP)
- Expanded card with full content
- Post number in monospace (top-right)
- Image full-width within card (max 800px)
- Anonymous name + timestamp
- Reply button (bottom-right)

### Reply Posts
- Nested with 8-unit left margin
- Subtle left border (2px) in accent color
- Compact layout: avatar placeholder + content inline
- Reference links to quoted posts (>>123456 format)

### Forms
- New Thread: Title input, textarea, file upload, board selector
- Reply Form: Compact textarea with submit button
- Upload preview before submit
- Character counter on textarea

### Moderation Elements
- Post ID visible on hover
- Report link (small, discrete)
- Timestamp shows relative time (2h ago) + absolute on hover

## Images
**Hero Image:** None - imageboards prioritize content immediately
**Thread Images:** User-uploaded, thumbnail in list view (60x60), full-size in thread (max 800px wide)
**Placeholders:** Simple gray boxes with camera icon for empty image slots

## Interaction Patterns
- Thread expansion: Click anywhere on card to view full thread
- Quick reply: Inline form appears at bottom of thread
- Post reference: Click >>123456 to highlight referenced post
- Image viewing: Click to open lightbox/fullscreen
- Board switching: Instant navigation without page refresh

## Mobile Considerations
- Single column layout
- Collapsible reply chains
- Bottom sheet for new thread/reply forms
- Swipe gestures for navigation between boards

**Visual Identity:** Functional, no-nonsense design that prioritizes content and community interaction over decoration. Clean, fast, and familiar to imageboard users while being accessible to newcomers.