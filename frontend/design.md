# Visual Design Specification

## 1. Overall direction

Create a clean, minimal, desktop-style web interface based on the
reference image's **layout and visual appearance only**. The reference
is not a source of website content or functionality. Do not reuse its
text, labels, icons, images, subject matter, or feature names.

The design should feel spacious, precise, and professional. Use a light
neutral palette, compact controls, subtle borders, soft shadows, and
generous whitespace. Avoid gradients, decorative cards, oversized
headings, and unnecessary visual elements.

## 2. Main layout

-   Use a light-gray page background: `#F0F0F0`.
-   Center one large white application container in the viewport.
-   Give it rounded corners (24--28 px), a thin `#E8E8E8` border, and a
    soft shadow.
-   Divide the container into three vertical areas:
    -   **Left panel:** fixed-width navigation area, approximately 220
        px.
    -   **Center:** flexible main workspace taking all remaining width.
    -   **Right panel:** fixed-width secondary panel, approximately 220
        px.
-   Separate the side panels from the center with subtle vertical
    borders.
-   Keep the center visually dominant and uncluttered.

## 3. Visual style

Use this neutral palette consistently:

  Purpose                    Color
  -------------------------- -----------
  Page background            `#F0F0F0`
  Main surfaces              `#FFFFFF`
  Subtle surfaces            `#F7F7F7`
  Hover / selected surface   `#EEEEEE`
  Borders                    `#E7E7E7`
  Primary text               `#171717`
  Secondary text             `#777777`
  Muted icons                `#929292`

**Typography:** Use `Inter`, with
`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` as
fallbacks. Keep text compact: 11--13 px for controls and labels, 14--16
px for important titles. Use medium or semibold weights; avoid oversized
typography.

## 4. Left panel

-   Full-height vertical panel with consistent 12--16 px inner padding.
-   Arrange a compact top area, a small tab/control area, a vertically
    stacked list, and a bottom utility area.
-   Use simple rows with an icon or small visual marker followed by a
    text area.
-   Rows should be approximately 36--40 px high, with 8--10 px corner
    radii.
-   Highlight the active row using a light-gray background, not a bright
    accent color.
-   Keep separators thin and use whitespace to distinguish groups.

## 5. Center workspace

-   Use the largest available area as an open, borderless work surface.
-   Place a compact floating toolbar near the top, centered
    horizontally.
-   Toolbar: white surface, thin border, soft shadow, rounded corners,
    and evenly spaced icon controls.
-   Keep the main working area visually centered with substantial
    whitespace.
-   Allow small contextual panels to float above the workspace without
    changing the three-column layout.
-   Place a compact floating interaction area near the bottom center.
    Use a white surface, subtle border and shadow, rounded corners, and
    neatly aligned controls.
-   Floating elements should remain secondary to the main workspace.

## 6. Right panel

-   Full-height vertical panel with independent scrolling when required.
-   Arrange a compact top action area, a small tab/control area, and
    vertically stacked content sections.
-   Each section should have a concise heading row and consistent
    internal spacing.
-   Use simple controls such as toggles, selectors, preview tiles, or
    compact option groups **only when required by the actual website**.
-   Keep controls aligned, compact, and consistent in height.
-   Separate sections using thin horizontal borders.

## 7. Component styling

-   Use one consistent outline icon set, preferably Lucide.
-   Standard icons: 14--18 px with a 1.7--1.9 px stroke.
-   Buttons and selectors: 32--36 px high, white or light-gray surfaces,
    `1px` neutral borders, and 9--11 px corner radii.
-   Small repeated items: 8--12 px corner radii.
-   Floating panels: 14--18 px corner radii and soft shadows.
-   Use subtle hover and selected states; keep transitions around
    120--160 ms.
-   Maintain a consistent spacing scale of 4, 8, 12, 16, and 24 px.

## 8. Responsive behavior

-   **Desktop:** retain the three-column layout.
-   **Tablet:** reduce side-panel widths or allow panels to collapse.
-   **Mobile:** use a single main workspace with navigation and
    secondary panels presented as drawers or sheets. Keep controls
    touch-friendly and prevent horizontal overflow.

## 9. Implementation rules

-   Treat this document strictly as a visual and layout reference.
-   Adapt the regions and reusable visual patterns to the actual
    website's existing content and functionality.
-   Do not copy or assume any feature, wording, data, or workflow from
    the reference image.
-   Do not add unrelated sections or invent functionality to fill the
    layout.
-   Reuse shared theme tokens and existing common components where
    available. Keep the implementation simple and consistent.
