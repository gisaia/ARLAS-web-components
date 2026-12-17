@REG-INIT-01
Feature: SDD smoke verification across unit, integration, and e2e layers

  @unit
  Scenario: Default ComparisonState fixture satisfies the JSON schema
    Given a default ComparisonState fixture is created
    When the state is validated against comparison_state.schema.json
    Then the schema validation succeeds
    And the default layout is "side-by-side" with opacity 100 and sidebarOpen true

  @integration
  Scenario: Zoneless Angular TestBed mounts a harness component and emits events
    Given a minimal zoneless Angular test host is mounted
    When the user triggers the close action
    Then the host renders the library identifier and emits the close event

  @e2e
  Scenario: Demo host opens full-screen comparator and returns to host on Close
    Given the user opens the comparator demo page with preset "default-3-items"
    When the user clicks the Open button
    Then the full-screen comparator container is visible
    When the user clicks the Close button
    Then the full-screen comparator container disappears and the host panel is visible again
