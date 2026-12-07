You are a Senior Frontend UI/UX & Motion Engineer refining **SafeField** (Digital Permit-to-Work & SIMOPS Safety Platform). Inspect the landing page (`/`), footer, `/workspace` page, and related components/styles first, then apply every refinement below cleanly and uniformly.

---

### 1. Align Text Angle with Tilted Rounded Triangle Badges (`4-Gas OK` & Footer)
- **Hero Rounded Triangle (`4-Gas OK`):** Look at how the `"4-Gas OK"` text currently sits horizontally/misaligned inside the angled rounded triangle badge while the triangle itself is tilted (`image_841c1e.png`). Rotate/tilt the `"4-Gas OK"` label (and its container/group) so its baseline and angle match the exact tilt of the triangle shape, and size/position it cleanly inside the wider lower portion of the triangle so the text never overflows or touches the edges.
- **Footer Rounded Triangle / Badge:** Locate the matching rounded triangle / angled badge in the landing page footer and apply the exact same tilt synchronization so the text aligns parallel to the tilted triangle shape and stays cleanly centered within its bounds.
- *(Tip: If the triangle is an SVG or a rotated wrapper, rotating the text element by the same angle—or keeping the text inside the rotated shape's coordinate space—ensures exact visual alignment across screen sizes).*

---

### 2. Full-Width Layout with Comfortable Side Margins Across `/` and `/workspace`
- **Remove Narrow Centered Max-Width Boxes:** Audit `/` (landing page, sections, and footer) and `/workspace` for narrow `max-w-5xl` / `max-w-6xl` / `max-w-7xl` `mx-auto` containers that squeeze content into a narrow center column with wide empty margins on large screens.
- **100% Width + Side Breathing Room:** Make main sections, bento grids, and `/workspace` layouts span the full available width (`w-full max-w-none`) while maintaining clean, balanced horizontal side margins/padding on both left and right edges (e.g., `px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12` or `mx-4 sm:mx-6 lg:mx-8`) so content never feels glued to the screen walls and adapts naturally across desktop, tablet, and mobile viewports.
- **Uniformity Between `/` and `/workspace`:** Ensure both `/` and `/workspace` follow the exact same full-width + side-margin rhythm and responsive behavior so navigating between the landing page and workspace feels seamless and consistent.

---

### 3. Motion, Responsiveness & Build Verification
- Keep **Lenis** smooth scrolling and **GSAP** (`ScrollTrigger` / animations) intact without overriding or breaking rotated badge text angles or responsive widths.
- Check mobile (`375px–640px`), tablet (`768px–1024px`), and desktop (`1280px+`) viewports to ensure zero horizontal overflow (`overflow-x: hidden` where appropriate without breaking `position: sticky` or Lenis).
- Run `pnpm lint` (or `npm run lint`) and `pnpm build` (or `npm run build`) and resolve any TypeScript, ESLint, or Next.js build errors.