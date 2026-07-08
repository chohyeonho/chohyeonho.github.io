# NUNBORA Evidence

Raw project root: `../../past projects/NUNBORA`

## Portfolio Claims And Evidence

- Representative role: inventory 담당.
  - Evidence: `../../past projects/캡스톤디자인5조_최종발표_팀 트리그리.pptx` slide 1.

- Grid inventory model supports item placement, removal, rotation-aware occupancy, and inventory data consistency.
  - Evidence: `Assets/_Project/Scripts/01_PM/GridInventory/Inventory/GridInventoryModel.cs`
  - Notes: `CanPlaceItem`, `PlaceItem`, `TryRemove`, `AddItemQuantity`; multiple cells can reference the same `ItemInstance`, so anchor and duplicate handling matter.

- Shop flow connects buy/sell UI with inventory placement and price logic.
  - Evidence: `Assets/_Project/Scripts/01_PM/Shop/ShopController.cs`
  - Evidence: `Assets/_Project/Assets/01_PM/PlanMD/상점 구매가 판매가를 ItemData.price 기준으로 통일.md`
  - Notes: buy catalog uses `ItemData.price * 2`, sell price uses `ItemData.price`, purchase completion waits for placement/gold approval and can refund if placement cannot complete.

- Quickslot participates in the same drag/drop item flow as grid inventory and storage.
  - Evidence: `Assets/_Project/Scripts/01_PM/Quickslot/QuickslotUIController.cs`
  - Evidence: `Assets/_Project/Assets/01_PM/PlanMD/QuickslotShiftClick.md`

- Chest/storage, inventory, and quickslot drag highlight correctness was explicitly planned and verified.
  - Evidence: `Assets/_Project/Assets/01_PM/PlanMD/상자 인벤 퀵슬롯 전체 드래그 하이라이트 정합성 수정.md`

- Unified item count/consume API combines grid inventory and quickslot ownership.
  - Evidence: `Assets/_Project/Scripts/01_PM/GridInventory/Inventory/PlayerItemInventoryQuery.cs`
  - Notes: `CountItem`, `HasItem`, `TryConsumeItem`, `BuildItemCounts`; `HashSet<ItemInstance>` prevents multi-cell items from being counted multiple times.

- Round/death item drop problem was treated as a lifecycle and stale-state issue.
  - Evidence: `Assets/_Project/Assets/01_PM/PlanMD/2라 이후 사망 아이템 드랍 누락 수정.md`
  - Evidence: `Assets/_Project/Scripts/06_Backend/Respawn/PlayerRespawn.cs`
  - Evidence: `Assets/_Project/Scripts/01_PM/GridInventory/GlobalDragDropRouter.cs`
  - Notes: `DropAllPlayerItemsAt` and `ClearAllPlayerItemsWithoutDrop` show the conceptual split between death drop and round-end penalty cleanup.

## Safe Portfolio Framing

- Say: Unity/C# gameplay and UI state flow, Photon/network-state troubleshooting.
- Do not say: commercial live-service incident response.
- Do not say: MapleStory Worlds or Lua production experience.
