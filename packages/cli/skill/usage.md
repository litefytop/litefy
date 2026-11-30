# Litefy UI Usage Reference

Cross-component defaults for generating UI with Litefy. Component docs cover the per-component API and behavior; this file holds the horizontal defaults. The developer's own decisions always take priority: these clauses constrain no one — they apply to the assistant only when the developer has not specified how to build UI. This file ships inside the Litefy skill, next to `SKILL.md`.

## Composition

1. Use the component when one exists: interactive elements such as button, input and select always use the installed packaged components — never hand-written native elements or button-like class strings; native elements with minimal styling are allowed only for shapes the library does not have.
2. Pick either the finished component or its low-level parts, never both: do not put a component's own parts inside its children (Dialog has a built-in close button); no Tabs inside Tabs, no Drawer pretending to be a sidebar.
3. Import paths: packaged components come from `@/ui/litefy/skins` (`data-variant` only works on skins — what `@/ui/litefy` exports is the unstyled skeleton); skeletons come from `@/ui/litefy/components`.
4. When a link looks like a button, reference `buttonVariants` and add the differing classes on top; never nest a Button inside a Link (nested interactions).
5. Cards are off by default: ordinary sections, forms, tables and helper text lay flat without card containers; hierarchy and grouping come from spacing and separators, not cards. Only three cases use cards — parallel entries grouped together (grid or list, each entry identical in structure, addable and removable, such as feature entries and result cards), standalone content blocks that need separation from the background (dashboard stats, summary highlights), and cards that are themselves clickable targets.
6. Cards come in static and clickable kinds: static cards get no hover, no pointer cursor and no hover motion; clickable cards use CardButton or `buttonVariants` — the motion belongs to the component, pages do not paste hover classes on their own.
7. Static content (non-interactive) never gets hover.
8. Icons come only from the project's chosen icon library components — no emoji as icons; no gradient buttons or decorative color blocks.

## Variants and States

9. outline is used standalone: buttons in standalone spots such as the topbar or sidebar.
10. text is used inline with text content: when sibling content under the same parent is text (table row actions, pagination), use text whenever the same row contains text.
11. primary carries priority (submit, confirm); danger marks high-risk actions only.
12. The text variant has exactly two forms: plain text (no background color, no shadow or border) and text wrapping a chip (using the skin's exported `chipBase` / `chipVariants`).
13. `ButtonRoot` is only for skeleton assembly or appearance-free buttons that truly need arbitrary children; business code does not use it to bypass the appearance contract.
14. For disabled states prefer native `disabled`; custom interactive entries use `data-disabled` / `aria-disabled` with JavaScript blocking; do not use `pointer-events-none` as a general disabled solution; disabling adds no DOM.
15. Paired states: changing the background color must pair with the text color — `hover:bg-hover` always comes with `hover:text-hover-fg`.
16. Semantic colors only express state — never decoration, never hierarchy.

## Field Label Layouts

17. vertical (default): normal forms — the page holds only form components and height is sufficient.
18. horizontal: height-constrained layouts always use horizontal — the classic layout with a query form above a table, preventing the form from growing tall enough to push content out of the viewport.
19. When the query form sits alone in a modal layer, it degrades to a normal form and vertical is allowed.
20. cell: list structures use cell — mobile menu lists, single-line and width-constrained, where the label sits with the value.
21. NumberField's `cell` is an inline stepper (no label slot) for compact quantity selection on cards and list rows.

The field mode and the mechanics of the three label layouts are documented in [Input](https://litefy.top/en/docs/component/input).

## Tokens and Customization

22. Semantic tokens only (`bg-background`, `text-primary`, etc.) — never literal color values; the concrete values live in the chosen scheme's design.md.
23. The focus ring uses the scheme's `focus-visible:focus-ring` — never hand-written ring styles.
24. Interactive elements keep a 44px hit area (`min-h-control` and its family) — never shrink it.
25. Customize only through explicit channels: props, `className`, `classNames.<slot>`; override width only when changing a semantic default, never re-stating defaults; control width and height are fixed — content-driven adaptive sizing is forbidden.
26. Spacing uses Tailwind numeric classes (`gap-4`, `p-4`) — no custom spacing values; spacing inside a group must be smaller than spacing between groups.

## Accessibility

27. Icon-only controls must carry an `aria-label`; visible text belongs in the accessible name.
28. The components already guarantee keyboard paths, contrast and hit-area floors — consumers must not break them: never strip the focus style with a bare `outline-none`.

Ready-made compositions for common scenarios (theme toggle, data table, settings, confirm delete, login) live in [Templates](https://litefy.top/en/docs/templates) — start from a template, then check it against the clauses above.
