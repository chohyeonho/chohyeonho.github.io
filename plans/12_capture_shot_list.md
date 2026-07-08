# Capture Shot List

Purpose: capture only images/GIFs that prove a portfolio claim. Do not add decorative screenshots.

## General Capture Rules

- Keep each asset focused on one claim.
- Prefer 16:9 or 4:3 crops for web detail pages.
- For PDF pages, avoid tiny UI text. Capture closer crops when the UI detail matters.
- Use short overlays only if needed: "Before", "After", "Buy", "Drop", "Transition".
- Do not include private Discord, Notion, account tokens, local paths, or unrelated desktop UI.
- Export GIFs short enough for the final PDF upload limit. If a GIF is too large, use a still sequence or a compressed MP4 thumbnail plan instead.

## Priority 1: NUNBORA

### `assets/portfolio/nunbora/inventory_grid.png`

- Shows: inventory grid with at least two different item sizes, ideally one rotated item.
- Proves: `GridInventoryModel` handles grid occupancy, shape, and anchor-based placement.
- Use in:
  - `/portfolio/nunbora/`
  - `profile/draft_portfolio_starpixie.html` page 2 or 3
- Good capture:
  - grid cells visible
  - item boundaries clear
  - no debug clutter covering the UI

### `assets/portfolio/nunbora/shop_buy_sell.png`

- Shows: shop UI next to inventory placement or sell catalog.
- Proves: shop flow is connected to inventory placement and item count/sell flow.
- Use in:
  - `/portfolio/nunbora/`
  - `profile/draft_portfolio_starpixie.html` NUNBORA overview
- Good capture:
  - buy/sell tab visible
  - item price visible if not too small
  - inventory placement area visible

### `assets/portfolio/nunbora/quickslot_consume.png`

- Shows: item in quickslot and inventory count/consume state.
- Proves: quickslot participates in player item ownership.
- Use in:
  - NUNBORA unified query section
  - Resume/portfolio PDF only if space remains
- Good capture:
  - quickslot visible
  - item stack count visible

### `assets/portfolio/nunbora/drag_drop_chest.gif`

- Shows: dragging item between inventory, chest/storage, and quickslot.
- Proves: `GlobalDragDropRouter` routes drop targets and keeps visual feedback consistent.
- Use in:
  - `/portfolio/nunbora/`
  - Portfolio PDF page 2 if compressed enough
- Good capture:
  - highlight color changes visible
  - source and target panels both visible
  - GIF starts before drag and ends after drop result

### `assets/portfolio/nunbora/death_drop_bug_before_after.png`

- Shows: before/after or annotated sequence for 2라운드 첫 사망 드랍 누락.
- Proves: death drop lifecycle issue and fix.
- Use in:
  - `/portfolio/nunbora/`
  - Portfolio PDF lifecycle page
- Good capture:
  - left side: bug condition or no dropped item
  - right side: fixed dropped item result
  - one short annotation explaining round-end penalty vs ordinary death drop

### `assets/portfolio/nunbora/playxpo_booth_01.jpg`

- Shows: booth/demo operation, if public use is okay.
- Proves: user observation and exhibition feedback experience.
- Use in:
  - portfolio closing or optional motivation section
- Good capture:
  - no faces without permission, or crop/blur faces
  - booth/demo context visible

## Priority 2: Zerosugar Rune

### `assets/portfolio/zerosugar-rune/stage_map.png`

- Shows: tutorial -> dungeon -> boss or representative level flow.
- Proves: level design responsibility and progression design.
- Use in:
  - `/portfolio/zerosugar-rune/`
  - Portfolio PDF page 5
- Good capture:
  - player path or major landmarks visible
  - not too dark

### `assets/portfolio/zerosugar-rune/interaction_chest.gif`

- Shows: enemy clear or unlocked chest, player interaction, key reward.
- Proves: `TreasureChest`, `PlayerInventory`, and `IInteractable` flow.
- Use in:
  - Zerosugar detail page
- Good capture:
  - E interaction moment visible
  - chest open animation visible
  - key gain visible if UI exists

### `assets/portfolio/zerosugar-rune/door_scene_transition.gif`

- Shows: key/door condition, door opening, transition start.
- Proves: `LockedDoor`, `KeyCondition`, `SceneTransitionInteraction`, input lock flow.
- Use in:
  - Zerosugar detail page
  - Portfolio PDF page 5 if compressed enough
- Good capture:
  - door prompt visible
  - transition result visible

## Priority 3: 2D Platformer

### `assets/portfolio/2d-platformer/attack_fsm.gif`

- Shows: player move/jump/fall and attack hit on enemy.
- Proves: player state flow, attack window, duplicate-hit prevention direction.
- Use in:
  - `/portfolio/2d-platformer/`
  - Portfolio PDF page 6
- Good capture:
  - attack animation and enemy hit reaction visible
  - player direction/facing visible

### `assets/portfolio/2d-platformer/stage_clear_loop.gif`

- Shows: finish trigger, next stage, death/restart or clear loop.
- Proves: game loop implementation.
- Use in:
  - 2D Platformer detail page
- Good capture:
  - finish trigger visible
  - scene transition or clear UI visible

## Minimum Viable Capture Set

If time is short, capture these first:

1. `assets/portfolio/nunbora/inventory_grid.png`
2. `assets/portfolio/nunbora/shop_buy_sell.png`
3. `assets/portfolio/nunbora/death_drop_bug_before_after.png`
4. `assets/portfolio/zerosugar-rune/door_scene_transition.gif`
5. `assets/portfolio/2d-platformer/attack_fsm.gif`

With only these five, the portfolio can show the representative system, one team interaction project, and one personal growth project.
