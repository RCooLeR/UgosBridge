![ugos-bridge overview](https://raw.githubusercontent.com/RCooLeR/UgosBridge/master/bridge/docs/images/ugos-nas-bridge.png)

## Quick overview

`ugos-bridge` is a lightweight, read-only metrics bridge for UGOS / UGREEN NAS hosts, Docker Compose stacks, and QEMU/libvirt virtual machines. It collects Docker, VM, host, storage, network, GPU, and hardware health telemetry and exports it to Prometheus and to Home Assistant through MQTT Discovery.

Prometheus metrics are served on `:9877` by default. MQTT/Home Assistant export is optional and enabled with environment variables.

- Images for `linux/amd64` and `linux/arm64`.
- Published as `rcooler/ugos-bridge`. `rcooler/ugos-exporter` is the former name and receives the same images; new installations should use `rcooler/ugos-bridge`.
- [Bridge documentation](https://github.com/RCooLeR/UgosBridge/blob/master/bridge/README.md) · [Home Assistant cards](https://github.com/RCooLeR/UgosBridge/blob/master/ha-cards/README.md) · [GitHub](https://github.com/RCooLeR/UgosBridge)

## [Changelog](https://github.com/RCooLeR/UgosBridge/blob/master/CHANGELOG.md)

### 1.0.8 - 2026-12-27

- Added opt-in multi-node MQTT identity scope (`UGOS_BRIDGE_MQTT_IDENTITY_SCOPE=host`), duplicate-bridge availability guard, and card `host` selection (default `global` scope preserves all existing topics and HA unique IDs).
- Hardened Docker/host/VM collectors, MQTT availability replay, metrics locking, CLI validation, non-root Dockerfile permissions, and HA card models; fixed nested filesystem pool duplication and hosts without `/proc/mdstat`.
- Updated Go to 1.27.5 with security fixes (`gorilla/websocket`, `GO-2026-5932`, `urfave/cli/v3` 3.17.0, `golang.org/x/net` 0.65.0), `debian:13.8-slim` runtime digests, and rebuilt both Home Assistant card bundles (Vite 8.4.6, TypeScript 7.1.2, Simple Icons 16.42.0).

### 1.0.7 - 2026-10-12

- Updated Vite to 8.3.4 and Simple Icons to 16.34.0 and regenerated both Home Assistant card bundles. The bridge runtime and configuration are unchanged.

Full history: [CHANGELOG.md](https://github.com/RCooLeR/UgosBridge/blob/master/CHANGELOG.md) · [GitHub Releases](https://github.com/RCooLeR/UgosBridge/releases)

## Installation

### Docker Compose

```yaml
services:
  ugos-bridge:
    image: rcooler/ugos-bridge:latest
    container_name: ugos-bridge
    restart: unless-stopped
    ports:
      - "9877:9877"
    environment:
      UGOS_BRIDGE_LISTEN_ADDRESS: ":9877"
      UGOS_BRIDGE_DOCKER_HOST: "unix:///var/run/docker.sock"
      UGOS_BRIDGE_SCRAPE_INTERVAL: "15s"
      UGOS_BRIDGE_HOST_METRICS_ENABLED: "true"
      UGOS_BRIDGE_HOST_PROCFS: "/host/proc"
      UGOS_BRIDGE_HOST_SYSFS: "/host/sys"
      UGOS_BRIDGE_HOST_NAME: "ugreen-nas"
      # UGOS Pro 1.19+ Docker Projects UI rejects a direct /:/rootfs bind.
      UGOS_BRIDGE_HOST_FILESYSTEMS: "/volume1:/volume1,/volume2:/volume2"
      UGOS_BRIDGE_HOST_VMS_ENABLED: "true"
      UGOS_BRIDGE_HOST_VIRSH_URI: "qemu:///system"
      UGOS_BRIDGE_MQTT_ENABLED: "false"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - /proc:/host/proc:ro
      - /sys:/host/sys:ro
      - /volume1:/volume1:ro
      - /volume2:/volume2:ro
      - /var/run/libvirt:/var/run/libvirt:ro
```

### MQTT and Home Assistant

Enable MQTT/Home Assistant discovery by setting:

```yaml
      UGOS_BRIDGE_MQTT_ENABLED: "true"
      UGOS_BRIDGE_MQTT_BROKER: "tcp://homeassistant.local:1883"
      UGOS_BRIDGE_MQTT_USER: "ha"
      UGOS_BRIDGE_MQTT_PASS: "change_me"
      UGOS_BRIDGE_MQTT_TOPIC_PREFIX: "ugos_bridge"
      UGOS_BRIDGE_MQTT_DISCOVERY_PREFIX: "homeassistant"
      UGOS_BRIDGE_MQTT_RETAIN: "true"
      UGOS_BRIDGE_MQTT_ENTITY_GRACE: "360s"
```

Keep `UGOS_BRIDGE_HOST_NAME`, the MQTT client ID and the topic prefix fixed once Home Assistant has discovered the devices; they are part of the entity identities.

### Prometheus scrape job

```yaml
  - job_name: 'ugos-bridge'
    static_configs:
      - targets: ['ugos-bridge:9877']
```

### Endpoints

```text
http://localhost:9877/metrics
http://localhost:9877/healthz
```

## PS

- UGOS Pro 1.19 and later reports `invalid configuration file` when its Docker Projects UI encounters `- /:/rootfs:ro`. Omit that bind when using the UI. It only affects optional host `/` filesystem telemetry (byte, inode, and read-only series); `/volume1`, `/volume2`, and all other configured bridge telemetry remain available. The bind remains valid for deployments managed outside the UGOS Docker Projects UI.
- `/healthz` reports that the process is alive. Watch the `ugos_bridge_up` metric to know whether collection works.
- The Docker socket is mounted read-only and the bridge only reads from the Docker Engine API. The HTTP listener has no authentication; keep port `9877` on a private network.
- Reference device: UGREEN DXP6800 Pro.

## Legal

MIT licensed. UgosBridge is an unofficial DIY open-source project and is not affiliated with, endorsed by, or sponsored by UGREEN. UGREEN, UGOS, and related product names are trademarks of their respective owners and are used only to describe compatibility and integration.
