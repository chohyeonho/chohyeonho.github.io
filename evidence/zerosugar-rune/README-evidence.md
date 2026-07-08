# Zerosugar Rune Evidence

Raw project root: `../../past projects/Zero_Sugar_Rune`

## Portfolio Claims And Evidence

- Role: 기획, 레벨 디자인 및 PM.
  - Evidence: `../../past projects/게임소프트웨어_팀3_최종보고서.pdf`
  - Evidence: `../../past projects/게임소프트웨어_팀3_발표자료.pptx`

- IInteractable-based interaction flow for player actions, treasure chests, locked doors, and levers.
  - Evidence: `Assets/02_Scripts/Hyeonho/Interact/IInteractable.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/Interact/PlayerInteraction.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/Interact/TreasureChest.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/Interact/LockedDoor.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/WallControl/LeverInteraction.cs`
  - Notes: `PlayerInteraction` uses `Physics.OverlapSphere`, interaction cooldown, nearest target selection, and supports multiple `IInteractable` components on one object.

- Door/key and scene transition conditions were separated into condition components.
  - Evidence: `Assets/02_Scripts/Hyeonho/SceneTransition/ICondition.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/SceneTransition/KeyCondition.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/SceneTransition/BoolCondition.cs`
  - Evidence: `Assets/02_Scripts/Hyeonho/SceneTransition/SceneTransitionInteraction.cs`
  - Notes: `SceneTransitionInteraction` disables all `PlayerInput` and Cinemachine input components during transition, invokes success events, saves player stats, unlocks the next stage, then loads the scene.

- Stage flow preserved player stats and unlocked stages across scene transitions.
  - Evidence: `Assets/02_Scripts/Hyeonho/SceneTransition/PlayerStatsManager.cs`

- Level design was a major responsibility.
  - Evidence: `Assets/01_Scenes/Hyeonho/FinalStages/`
  - Evidence: `Assets/01_Scenes/Hyeonho/New Map *.unity`

## Safe Portfolio Framing

- Say: level design, PM, interaction/scene-flow scripting, integration troubleshooting.
- Do not overframe it as a deep gameplay-system engineering project equal to NUNBORA.
