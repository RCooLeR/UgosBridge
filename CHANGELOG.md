# Changelog

## [Unreleased]

## [1.0.8] - 2026-12-27

### Added

- Run several bridges against one MQTT broker and Home Assistant with
  `UGOS_BRIDGE_MQTT_IDENTITY_SCOPE=host` on every additional bridge. Host scope
  requires `UGOS_BRIDGE_HOST_NAME` and appends its slug to the MQTT client ID
  and topic prefix, nests Docker project, container and VM devices under the
  host device, derives discovery topics from unique IDs, and sends
  `default_entity_id` (Home Assistant 2025.10+). The default `global` scope
  keeps every existing topic, discovery payload, device ID and unique ID; a
  golden test pins them.
- Duplicate-bridge guard: a bridge that finds another bridge process online on
  its availability topic publishes nothing until that bridge goes offline, a
  running bridge restores its availability when another client marks it
  offline, and repeated short sessions log a duplicate client ID hint.
- The cards' `host` option selects a node: Docker projects, containers and VMs
  are limited to the selected host when host-scoped bridges are present, and a
  card without `host` keeps showing the global-scope bridge.
- Documentation for running a second bridge and an example for arm64
  single-board computers.

### Changed

- The online availability payload now starts with a prefix derived from the
  MQTT client ID (`online_<client_hash>_<process_hash>`).
- Organize documentation by component, with a minimal root README, bridge
  references under `bridge/docs/`, and shared card guides under `ha-cards/docs/`.
  Build paths and configuration are unchanged.
- Move Prometheus and Home Assistant MQTT packages to `internal/metrics` and
  `internal/hamqtt`, matching the other bridges. Simplify their Go API names;
  metric names, MQTT topics, discovery IDs, and publishing behavior are unchanged.
- Update the Go toolchain to 1.27.5, `urfave/cli/v3` to 3.17.0, `prometheus/common`
  to 0.75.0, `procfs` to 0.23.0, `golang.org/x/net` to 0.65.0, `govulncheck` to
  1.11.0, and the remaining runtime dependencies. Update pinned container images to
  `golang:1.27.5-alpine3.25` and refreshed `debian:13.8-slim` digests.
- Update Vite to 8.4.6, TypeScript to 7.1.2, and Simple Icons to 16.42.0, bump
  card package versions to 1.0.8, and rebuild both Home Assistant bundles.
- Update GoReleaser to 2.20.7, its action to 7.3.0, `actions/setup-node` to 7.2.0,
  and the Docker login action to 4.8.0.

### Fixed

- Harden Docker API, host, and VM collectors, MQTT availability replay, metrics
  snapshot concurrency/locking, CLI configuration validation, non-root Dockerfile
  permissions, Compose examples, and Home Assistant card live models ([#49](https://github.com/RCooLeR/UgosBridge/pull/49)).
- Use concise container names for host-scoped nodes even when Memory arrives
  before Docker metadata, and shorten image digests with the full value on hover.
- Keep nested filesystem paths intact in the cards: `/mnt/userdata` no longer
  produces an extra `/mnt` storage pool with the same readings.
- Host collection no longer fails on hosts without software RAID, whose kernel
  has no `/proc/mdstat` (for example most single-board computers); they report
  no arrays.

### Security

- Require Go 1.27.5 for source, CI, and container builds to include Go 1.27.3–1.27.5
  standard-library security fixes (including GO-2026-6859 / CVE-2026-97054 and
  CVE-2026-97044–97053), and update `gorilla/websocket` (GO-2026-6278) and
  `golang.org/x/crypto` / `golang.org/x/net` (GO-2026-5932).

## [1.0.7] - 2026-10-12

### Changed

- Updated Vite to 8.3.4 and Simple Icons to 16.34.0 after Dependabot's follow-up
  scan, including Rolldown 1.2.13 and PostCSS 8.5.29, and regenerated both Home
  Assistant card bundles. The bridge runtime and configuration are unchanged.

## [1.0.6] - 2026-10-12

This patch updates the bridge and card dependencies and fixes the October Go
and card-build dependency security findings. Public metrics, configuration, and
Home Assistant card behavior remain unchanged.

### Changed

- Consolidated development on the `master` default branch with required bridge,
  card, container, and release-snapshot checks.
- Updated Go dependencies (Prometheus client 1.25, `urfave/cli` 3.14, and `x/sys`
  0.49), the Go build image to 1.27.2, the Debian 13.7 runtime image digest, and
  pinned GitHub Actions versions, including `setup-node` 7.1.
- Updated Vite to 8.3.2 and Simple Icons to 16.33.0, and regenerated both Home
  Assistant card bundles with the updated toolchain.
- Use Dependabot's default labels so it can create missing dependency and
  ecosystem labels automatically instead of warning about a custom label.

### Security

- Require Go 1.27.2 for source, CI, release, and container builds, and update
  `golang.org/x/net` to 0.60.0 to include the October HTTP and TLS security fixes.
- Update the development-only `source-map-js` dependency to 1.2.2 to address
  indexed source-map denial of service (GHSA-68fv-2mgg-jv7q).

## [1.0.5] - 2026-09-27

This patch adds UGOS fan RPM telemetry and displays CPU and system fans in both
Home Assistant cards. It also documents the UGOS Pro 1.19+ rootfs mount restriction.

### Added

- CPU fan RPM in the CPU section and individual system fan RPMs in System Load
  in both Home Assistant cards, discovered automatically from the selected
  host's fan entities. Missing readings are hidden and genuine zero RPM is
  preserved.
- Read-only fan RPM collection from the UGOS `/proc/it86/fan` interface when
  hwmon exposes no valid fan readings. CPU and system fans are exported through
  the existing Prometheus and Home Assistant sensors using the existing host
  procfs mount. The format is confirmed on DXP6800 Pro and reported on DXP2800GT
  ([#7](https://github.com/RCooLeR/UgosBridge/issues/7)); end-to-end exporter
  verification was performed on DXP6800 Pro.

### Changed

- Include both built Home Assistant card JavaScript files as release downloads,
  with SHA-256 checksums and the existing release artifact attestation.
- Documented that the UGOS Pro 1.19+ Docker Projects UI rejects the direct
  host-root bind `/:/rootfs:ro` with a generic `invalid configuration file`
  message, and made the example deployment UI-compatible without reducing
  `/volume1` or `/volume2` telemetry.

### Upgrade

- Pull `rcooler/ugos-bridge:1.0.5` or rebuild from the tagged source. Keep the
  existing read-only host procfs mount (`/proc:/host/proc:ro`); fan collection
  requires neither host-root access nor new privileges.
- Replace both Home Assistant card JavaScript resources and hard-refresh the
  dashboard. No additional card configuration is needed for UGOS fan sensors.

## [1.0.4] - 2026-09-02

This patch modernizes the bridge, container, card, and release toolchains;
hardens container deployment and supply-chain metadata; and improves Home
Assistant numeric presentation without changing raw telemetry or public metric
contracts.

### Added

- A native `ugos-bridge healthcheck` command and container health checks that
  do not require `curl` or `wget` in the runtime image.
- Weekly Dependabot coverage for Go modules, npm workspaces, Docker images,
  and GitHub Actions.
- Pinned Go vulnerability scanning in CI through the module's Go tool
  dependency.
- Reproducible release timestamps, OCI metadata, image SBOMs, BuildKit
  provenance, and GitHub artifact attestations.
- Container build validation and a hardened-container smoke test in CI.

### Changed

- Upgraded the bridge to Go 1.27 and current Go dependencies, including the
  `urfave/cli` v3 API and `sync.WaitGroup.Go`.
- Consolidated the duplicate root and bridge Go modules into the single
  `bridge` module.
- Consolidated both Home Assistant cards into one npm workspace and lockfile.
- Upgraded the card toolchain to TypeScript 7 and Vite 8's native
  Rolldown/Oxc pipeline, and enabled additional strict type checks.
- Upgraded card runtime dependencies to Lit 3.3.3 and Simple Icons 16.28.0.
- Upgraded the build image to Go 1.27 on Alpine 3.24 and the runtime image to
  Debian 13.6, with recorded multi-platform image digests.
- Modernized Docker builds with cross-compilation, BuildKit cache mounts,
  linked copies, image metadata, and a graceful stop signal.
- Hardened the Compose example with a read-only filesystem, dropped Linux
  capabilities, `no-new-privileges`, PID limits, an init process, and a
  bounded temporary filesystem.
- Updated GitHub Actions and Docker actions to their current Node 24-based
  releases and pinned every action to an immutable commit.

### Fixed

- Home Assistant MQTT discovery now supplies entity-specific display precision,
  preventing excessive decimal places in the UI while preserving full MQTT
  values for history, statistics, templates, and automations ([#1]).
- Made GoReleaser container snapshots compatible with local Docker exports by
  disabling attestations only for snapshots; tagged images retain SBOMs and
  maximum provenance.

### Compatibility

- No Prometheus metric names, types, labels, or sample values changed. The
  exporter continues to expose raw floating-point precision; dashboard display
  rounding belongs in Grafana or PromQL.
- No Home Assistant MQTT state topics or raw state values were removed, renamed,
  or rounded. The new discovery property is additive.
- Published container images remain available for Linux AMD64 and ARM64.
- Source builds now use Go 1.27, and the runtime image is based on Debian 13.6.

### Upgrade

- Pull `rcooler/ugos-bridge:1.0.4` or rebuild the bridge from the tagged source.
- Restart the bridge so retained Home Assistant discovery payloads are
  republished with the display-precision suggestions.
- Refresh both bundled Home Assistant card resources after upgrading.

## [1.0.3] - 2026-08-05

This release makes Home Assistant data resilient across bridge and container
rebuilds, adds NUT UPS monitoring, and restores complete NAS card telemetry.

### Added

- Optional NUT UPS collection for status, battery, runtime, load, voltage,
  frequency, temperature, and available power values.
- UPS metrics in Prometheus and UPS sensors and binary sensors in Home
  Assistant.
- Configurable rolling temperature averaging, with a default window of two
  minutes, to reduce alerts caused by brief sensor spikes.
- CI coverage for Go tests, race detection, card builds, committed bundles, and
  GoReleaser snapshots.
- Security-patched card build dependencies with zero reported npm audit
  vulnerabilities.

### Changed

- Home Assistant entities now publish scalar state topics and compact attribute
  topics instead of attaching the complete host snapshot to every entity.
- MQTT discovery, state, attributes, and availability are published only when
  their useful values change.
- MQTT reconnects replay retained discovery and state atomically before the
  bridge is marked online.
- Missing entities use an unavailable grace period before discovery is removed.
- Per-process Home Assistant entities are opt-in through
  `UGOS_BRIDGE_MQTT_PROCESS_ALLOWLIST`; process metrics remain available in
  Prometheus.
- Disk identities use a serial number or normalized sysfs path for Home
  Assistant rather than an unstable enumeration position.
- Temperature metrics report the configured rolling average. Set
  `UGOS_BRIDGE_HOST_TEMPERATURE_AVERAGE_WINDOW=0s` for raw samples.

### Fixed

- Prevented CPU, RAM, GPU, Docker project, storage, and network entities from
  disappearing after bridge container rebuilds.
- Corrected System Load percentage, progress, severity, and process-detail
  behavior in the bundled cards.
- Restored Docker project and virtual-machine child discovery and details.
- Restored storage pool, drive, GPU, and network information in both NAS cards.
- Restored the selected-project desktop layout with storage and containers side
  by side while retaining responsive mobile stacking.
- Prevented NVMe data from moving between Home Assistant disk entities when
  kernel enumeration changes.
- Normalized incorrectly scaled NUT battery voltages and suppressed implausible
  AC output-voltage readings.

### Compatibility

- Prometheus has no removed or renamed metrics and no label-key changes in this
  release. The new `ugos_bridge_host_ups_*` metrics are additive.
- `ugos_bridge_host_load_average` remains a raw Linux load average, not a
  percentage.
- `ugos_bridge_host_ups_power_watts{type="nominal_real"}` is rated UPS
  capacity, not live power consumption.
- Prometheus container series retain the runtime `container_id` label, and disk
  series retain the kernel `disk` label. Recreated containers or renamed kernel
  devices can therefore create new Prometheus time series.
- A stable host name is required. Configure `UGOS_BRIDGE_HOST_NAME` or mount the
  host hostname file rather than relying on a Docker container hostname.
- Third-party MQTT consumers using the previous shared JSON state topics must
  migrate to the scalar entity topics. The bundled cards support the current
  contract.
- `UGOS_BRIDGE_MQTT_ENTITY_GRACE` replaces
  `UGOS_BRIDGE_MQTT_EXPIRE_AFTER`; the previous variable remains accepted as an
  alias.

### Upgrade

- Pull or rebuild the bridge image to install the included `nut-client`.
- Keep `UGOS_BRIDGE_HOST_NAME`, `UGOS_BRIDGE_MQTT_CLIENT_ID`, and
  `UGOS_BRIDGE_MQTT_TOPIC_PREFIX` stable across rebuilds.
- Refresh the bundled detailed and compact Home Assistant card resources after
  deployment.

[Unreleased]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.8...HEAD
[1.0.8]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/RCooLeR/UgosBridge/compare/v1.0.2...v1.0.3

[#1]: https://github.com/RCooLeR/UgosBridge/issues/1
