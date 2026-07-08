# 2D Platformer Evidence

Raw project root: `../../past projects/2D-Platformer-2025-Summer`

## Portfolio Claims And Evidence

- Personal learning project with Unity/C# basics extended beyond tutorial-like foundations.
  - Evidence: `README.md`

- Player movement uses explicit state changes for idle, move, jump, and fall flow.
  - Evidence: `Assets/Scripts/Player/PlayerController.cs`
  - Notes: `PlayerState` includes `Idle`, `Move`, `Jump`, `Fall`; grounded checks use foot raycasts, and stomp attacks are separated from ordinary enemy damage.

- Combat was extended through player attack, weapon data, hit/stomp damage, and event flow.
  - Evidence: `Assets/Scripts/Player/PlayerAttack.cs`
  - Evidence: `Assets/Scripts/Player/WeaponController.cs`
  - Evidence: `Assets/Scripts/Weapons/WeaponData.cs`
  - Evidence: `Assets/Scripts/Player/PlayerEvents.cs`
  - Notes: `PlayerAttack` deals damage only while `ShouldBeDamaging` is true, uses `Physics2D.CircleCastAll`, and tracks already-hit `IDamageable` targets to prevent duplicate hits during one swing.

- Health, UI, score, and stage flow were separated into manager/data/event classes.
  - Evidence: `Assets/Scripts/Player/PlayerHealth.cs`
  - Evidence: `Assets/Scripts/Player/PlayerData.cs`
  - Evidence: `Assets/Scripts/Managers/GameManager.cs`
  - Evidence: `Assets/Scripts/Managers/UIManager.cs`
  - Evidence: `Assets/Scripts/Managers/InputManager.cs`

## Safe Portfolio Framing

- Say: personal growth, basic gameplay loop, state handling, event-driven UI/sound separation.
- Do not overstate it as a production-level project.
