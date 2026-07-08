# Asset Manifest

This pass does not assume the screenshots already exist. Missing images are represented by placeholders in HTML/pages.

Detailed capture direction is maintained in `plans/12_capture_shot_list.md`.

## Current Available Assets

- No curated `assets/portfolio/` screenshots were present at the start of this pass.
- Project folders contain many raw Unity assets, but they are not curated for portfolio display.
- Existing profile HTML includes placeholders instead of final captures.

## Needed NUNBORA Assets

- `assets/portfolio/nunbora/inventory_grid.png`
  - Shows grid inventory with different item sizes and occupied cells.

- `assets/portfolio/nunbora/shop_buy_sell.png`
  - Shows buy/sell shop UI connected to inventory.

- `assets/portfolio/nunbora/quickslot_consume.png`
  - Shows quickslot item use/equip state.

- `assets/portfolio/nunbora/drag_drop_chest.gif`
  - Shows drag/drop between inventory, storage/chest, and quickslot.

- `assets/portfolio/nunbora/death_drop_bug_before_after.png`
  - Shows or illustrates death-drop issue before/after fix.

- `assets/portfolio/nunbora/playxpo_booth_01.jpg`
  - Shows PlayXpo booth or demo operation.

## Needed Zerosugar Rune Assets

- `assets/portfolio/zerosugar-rune/stage_map.png`
  - Shows stage/level design.

- `assets/portfolio/zerosugar-rune/interaction_chest.gif`
  - Shows chest interaction and key acquisition.

- `assets/portfolio/zerosugar-rune/door_scene_transition.gif`
  - Shows key/door/scene transition flow.

## Needed 2D Platformer Assets

- `assets/portfolio/2d-platformer/attack_fsm.gif`
  - Shows attack or state transition behavior.

- `assets/portfolio/2d-platformer/stage_clear_loop.gif`
  - Shows stage clear, score, or loop progression.

## Placeholder Policy

- Do not create broken image links.
- For missing assets, render a placeholder block with:
  - intended filename
  - what the screenshot/GIF should show
  - why it matters

## Placeholder Locations Created

- `portfolio/nunbora/index.md`
  - `inventory_grid.png`, `shop_buy_sell.png`, `drag_drop_chest.gif`, `death_drop_bug_before_after.png`
- `portfolio/zerosugar-rune/index.md`
  - `stage_map.png`, `interaction_chest.gif`, `door_scene_transition.gif`
- `portfolio/2d-platformer/index.md`
  - `attack_fsm.gif`, `stage_clear_loop.gif`
- `profile/draft_portfolio_starpixie.html`
  - Print placeholders for NUNBORA, Zerosugar Rune, and 2D Platformer capture slots.
- `profile/draft_resume_starpixie.html`
  - Print placeholder for final resume photo.
