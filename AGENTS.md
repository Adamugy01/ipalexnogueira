# Architecture
- Keep attribution capture, checkout URL construction and the reference video's reveal threshold in one tested module so every purchase link follows the same rules.
- Serve authorized media through asset pointers using native HTML video without browser controls, a transparent tap surface and custom pause/audio/progress controls; this preserves independent playback and consistent mobile recovery without obscuring footage.
- Gate the original third-party tracking loader and attribution storage through the shared consent module; reload after withdrawal because the supplied loader exposes no complete teardown API.
- Use stable viewport units and fixed responsive video dimensions for the stage, without automatic scrolling or CTA-driven resizing; all visual colours and shadows remain semantic CSS tokens.
- Keep offer values and pause/exit recovery eligibility in a tested VSL module; show recovery inside the player without trapping browser navigation.