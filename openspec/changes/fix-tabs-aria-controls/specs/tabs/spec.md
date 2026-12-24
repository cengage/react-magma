# Spec Delta

## Purpose

Provide valid tab-to-panel relationships for related content while allowing applications to manage external content independently.

## ADDED Requirements

### Requirement: Generated references identify the active mounted panel

For styled and unstyled tabs without an explicit styled Tab override, generated `aria-controls` SHALL identify the active tab's matching mounted panel by its actual ID and SHALL otherwise be omitted. The following scenarios are evaluated after effects settle.

#### Scenario: Tabs without panels

- **WHEN** styled or unstyled tabs render without panels or explicit `aria-controls`, including tabs whose `onChange` switches a shared external form
- **THEN** all tabs omit `aria-controls` in every selection state
- **AND** selecting tabs still updates the external content in that composition

#### Scenario: Active panel reference after switching

- **WHEN** a styled or unstyled tab group with panels switches its active tab
- **THEN** only the active tab receives a generated reference to its matching mounted panel's actual ID
- **AND** inactive tabs omit generated references

#### Scenario: Panel added or removed

- **WHEN** the active tab's matching panel is added or removed after mount
- **THEN** its generated reference is added with the mounted panel's actual ID or removed with the panel, respectively

#### Scenario: Consumer-provided panel ID

- **WHEN** the active panel has a consumer-provided ID
- **THEN** that ID remains on the panel and is referenced by the active tab

### Requirement: Explicit styled Tab references retain precedence

A consumer-provided `aria-controls` on styled Tab SHALL retain its existing precedence over generated references, independently of selection or panel availability.

#### Scenario: Explicit styled Tab reference

- **WHEN** a styled Tab has an explicit `aria-controls`, with or without a matching panel
- **THEN** the value is preserved in active and inactive states, including references to external content used by ScrollSpy
