# Architecture
- Keep attribution capture, checkout URL construction and the reference video's reveal threshold in one tested module so every purchase link follows the same rules.
- Serve the authorized reference media through asset pointers using native HTML video with no browser controls and an accessible tap surface for playback/pause; this preserves independent playback and consistent mobile recovery.
- Gate the original third-party tracking loader and attribution storage through the shared consent module; reload after withdrawal because the supplied loader exposes no complete teardown API.
- Use stable viewport units and fixed responsive video dimensions for the stage, without automatic scrolling or CTA-driven resizing; all visual colours and shadows remain semantic CSS tokens.
- Keep offer values and pause/exit recovery eligibility in a tested VSL module; show recovery inside the player without trapping browser navigation.