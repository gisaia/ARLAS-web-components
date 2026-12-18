# Smoke Verification Gate (`REG-INIT-*`)

## REG-INIT-01 [IMPLEMENTED]

**When** the SDD verification smoke suite runs across the three test layers (`@unit`, `@integration`, `@e2e`),
**the system shall**:
1. Validate a `ComparisonState` fixture against `comparison_state.schema.json`.
2. Mount a minimal zoneless Angular component in `TestBed` and verify signal input binding and output emission.
3. Open the full-screen comparator shell in `/comparator-demo` and return to the host panel on Close.
