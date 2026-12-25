package metrics

import (
	"strconv"
	"sync/atomic"
	"time"

	"github.com/prometheus/client_golang/prometheus"

	"github.com/RCooLeR/UgosBridge/bridge/internal/model"
)

type metricsState struct {
	snapshot       model.Snapshot
	hasSnapshot    bool
	up             float64
	lastCollection float64
	statsErrors    float64
}

// Metrics exposes bridge snapshots to Prometheus via an atomic snapshot-backed
// collector so concurrent scrapes never observe torn or reset metric sets.
type Metrics struct {
	state atomic.Pointer[metricsState]

	containerCPU                    *prometheus.Desc
	containerMemory                 *prometheus.Desc
	containerMemoryLimit            *prometheus.Desc
	containerRunning                *prometheus.Desc
	containerStatsOK                *prometheus.Desc
	containerCPUSeconds             *prometheus.Desc
	containerCPUUserSeconds         *prometheus.Desc
	containerCPUSystemSeconds       *prometheus.Desc
	containerCPUCFSPeriods          *prometheus.Desc
	containerCPUCFSThrottledPeriods *prometheus.Desc
	containerCPUCFSThrottledSeconds *prometheus.Desc
	containerSpecCPUQuota           *prometheus.Desc
	containerSpecCPUPeriod          *prometheus.Desc
	containerSpecCPUShares          *prometheus.Desc
	containerMemoryRaw              *prometheus.Desc
	containerMemoryWorkingSet       *prometheus.Desc
	containerMemoryMaxUsage         *prometheus.Desc
	containerMemoryRSS              *prometheus.Desc
	containerMemoryCache            *prometheus.Desc
	containerMemorySwap             *prometheus.Desc
	containerMemoryFailCount        *prometheus.Desc
	containerSpecMemoryLimit        *prometheus.Desc
	containerSpecMemorySwapLimit    *prometheus.Desc
	containerOOMKilled              *prometheus.Desc
	containerOOMEvents              *prometheus.Desc
	containerStartTime              *prometheus.Desc
	containerHealth                 *prometheus.Desc
	containerPIDsCurrent            *prometheus.Desc
	containerNetworkBytes           *prometheus.Desc
	containerNetworkPackets         *prometheus.Desc
	containerNetworkErrors          *prometheus.Desc
	containerNetworkDrops           *prometheus.Desc
	containerBlockIOBytes           *prometheus.Desc
	containerBlockIOOperations      *prometheus.Desc
	containerBlockIOTime            *prometheus.Desc
	containerFilesystemSize         *prometheus.Desc
	projectCPU                      *prometheus.Desc
	projectMemory                   *prometheus.Desc
	projectTotal                    *prometheus.Desc
	projectRunning                  *prometheus.Desc

	hostInfo               *prometheus.Desc
	hostCPU                *prometheus.Desc
	hostCPUCore            *prometheus.Desc
	hostCPUFrequency       *prometheus.Desc
	hostCPUGovernorInfo    *prometheus.Desc
	hostLoad               *prometheus.Desc
	hostUptime             *prometheus.Desc
	hostContextSwitches    *prometheus.Desc
	hostProcessesRunning   *prometheus.Desc
	hostProcessesBlocked   *prometheus.Desc
	hostMemory             *prometheus.Desc
	hostFilesystemBytes    *prometheus.Desc
	hostFilesystemInodes   *prometheus.Desc
	hostFilesystemReadOnly *prometheus.Desc
	hostDiskInfo           *prometheus.Desc
	hostDiskSize           *prometheus.Desc
	hostDiskReadBytes      *prometheus.Desc
	hostDiskWriteBytes     *prometheus.Desc
	hostDiskReadIOPS       *prometheus.Desc
	hostDiskWriteIOPS      *prometheus.Desc
	hostDiskBusy           *prometheus.Desc
	hostArraySize          *prometheus.Desc
	hostArrayDisks         *prometheus.Desc
	hostArraySync          *prometheus.Desc
	hostBondInfo           *prometheus.Desc
	hostBondSpeed          *prometheus.Desc
	hostBondCarrier        *prometheus.Desc
	hostBondSlaves         *prometheus.Desc
	hostBondSlaveInfo      *prometheus.Desc
	hostBondSlaveSpeed     *prometheus.Desc
	hostBondSlaveCarrier   *prometheus.Desc
	hostNetworkInfo        *prometheus.Desc
	hostNetworkSpeed       *prometheus.Desc
	hostNetworkCarrier     *prometheus.Desc
	hostNetworkBytes       *prometheus.Desc
	hostNetworkThroughput  *prometheus.Desc
	hostNetworkPackets     *prometheus.Desc
	hostNetworkErrors      *prometheus.Desc
	hostNetworkDrops       *prometheus.Desc
	hostGPUInfo            *prometheus.Desc
	hostGPUBusy            *prometheus.Desc
	hostGPUFrequency       *prometheus.Desc
	hostGPUEngine          *prometheus.Desc
	hostGPUStat            *prometheus.Desc
	hostTemperature        *prometheus.Desc
	hostFanSpeed           *prometheus.Desc
	hostCoolingState       *prometheus.Desc
	hostCoolingPercent     *prometheus.Desc
	hostUPSInfo            *prometheus.Desc
	hostUPSStatus          *prometheus.Desc
	hostUPSOnline          *prometheus.Desc
	hostUPSOnBattery       *prometheus.Desc
	hostUPSLowBattery      *prometheus.Desc
	hostUPSCharge          *prometheus.Desc
	hostUPSRuntime         *prometheus.Desc
	hostUPSVoltage         *prometheus.Desc
	hostUPSLoad            *prometheus.Desc
	hostUPSPower           *prometheus.Desc
	hostUPSFrequency       *prometheus.Desc
	hostUPSTemperature     *prometheus.Desc
	hostProcessCount       *prometheus.Desc
	hostProcessCPU         *prometheus.Desc
	hostProcessMemory      *prometheus.Desc
	hostProcessCPUTime     *prometheus.Desc
	hostVMInfo             *prometheus.Desc
	hostVMRunning          *prometheus.Desc
	hostVMVCPUs            *prometheus.Desc
	hostVMCPU              *prometheus.Desc
	hostVMCPUTime          *prometheus.Desc
	hostVMMemory           *prometheus.Desc
	hostVMBlockBytes       *prometheus.Desc
	hostVMNetworkBytes     *prometheus.Desc

	up             *prometheus.Desc
	lastCollection *prometheus.Desc
	statsErrors    *prometheus.Desc
}

// New registers the bridge collector with registry. It panics if registration fails,
// including when the same metrics have already been registered.
func New(registry prometheus.Registerer) *Metrics {
	containerLabels := []string{"container_id", "container", "project", "image", "state"}
	containerNetLabels := []string{"container_id", "container", "project", "image", "state", "interface", "direction"}
	containerOpLabels := []string{"container_id", "container", "project", "image", "state", "operation"}
	containerTypeLabels := []string{"container_id", "container", "project", "image", "state", "type"}
	projectLabels := []string{"project", "running", "total"}
	diskLabels := []string{"host", "disk", "type"}
	vmLabels := []string{"host", "ugos_vm_id", "vm"}

	m := &Metrics{
		containerCPU:                    prometheus.NewDesc("ugos_bridge_container_cpu_usage_percent", "CPU usage percentage by container.", containerLabels, nil),
		containerMemory:                 prometheus.NewDesc("ugos_bridge_container_memory_usage_bytes", "Effective working-set style memory usage by container in bytes.", containerLabels, nil),
		containerMemoryLimit:            prometheus.NewDesc("ugos_bridge_container_memory_limit_bytes", "Configured memory limit by container in bytes.", containerLabels, nil),
		containerRunning:                prometheus.NewDesc("ugos_bridge_container_running", "Whether the container is running (1) or not (0).", containerLabels, nil),
		containerStatsOK:                prometheus.NewDesc("ugos_bridge_container_stats_collected", "Whether container stats were collected successfully (1) or not (0).", containerLabels, nil),
		containerCPUSeconds:             prometheus.NewDesc("ugos_bridge_container_cpu_usage_seconds_total", "Total CPU time consumed by the container in seconds.", containerLabels, nil),
		containerCPUUserSeconds:         prometheus.NewDesc("ugos_bridge_container_cpu_user_seconds_total", "User-mode CPU time consumed by the container in seconds.", containerLabels, nil),
		containerCPUSystemSeconds:       prometheus.NewDesc("ugos_bridge_container_cpu_system_seconds_total", "Kernel-mode CPU time consumed by the container in seconds.", containerLabels, nil),
		containerCPUCFSPeriods:          prometheus.NewDesc("ugos_bridge_container_cpu_cfs_periods_total", "Completely elapsed CFS periods for the container.", containerLabels, nil),
		containerCPUCFSThrottledPeriods: prometheus.NewDesc("ugos_bridge_container_cpu_cfs_throttled_periods_total", "CFS periods in which the container was throttled.", containerLabels, nil),
		containerCPUCFSThrottledSeconds: prometheus.NewDesc("ugos_bridge_container_cpu_cfs_throttled_seconds_total", "Total throttled CFS time for the container in seconds.", containerLabels, nil),
		containerSpecCPUQuota:           prometheus.NewDesc("ugos_bridge_container_spec_cpu_quota", "Configured CPU CFS quota for the container in microseconds.", containerLabels, nil),
		containerSpecCPUPeriod:          prometheus.NewDesc("ugos_bridge_container_spec_cpu_period", "Configured CPU CFS period for the container in microseconds.", containerLabels, nil),
		containerSpecCPUShares:          prometheus.NewDesc("ugos_bridge_container_spec_cpu_shares", "Configured CPU shares for the container.", containerLabels, nil),
		containerMemoryRaw:              prometheus.NewDesc("ugos_bridge_container_memory_usage_raw_bytes", "Raw memory usage reported by Docker for the container in bytes.", containerLabels, nil),
		containerMemoryWorkingSet:       prometheus.NewDesc("ugos_bridge_container_memory_working_set_bytes", "Working-set memory usage by container in bytes.", containerLabels, nil),
		containerMemoryMaxUsage:         prometheus.NewDesc("ugos_bridge_container_memory_max_usage_bytes", "Peak memory usage reported for the container in bytes.", containerLabels, nil),
		containerMemoryRSS:              prometheus.NewDesc("ugos_bridge_container_memory_rss_bytes", "RSS memory usage by container in bytes.", containerLabels, nil),
		containerMemoryCache:            prometheus.NewDesc("ugos_bridge_container_memory_cache_bytes", "Page cache memory usage by container in bytes.", containerLabels, nil),
		containerMemorySwap:             prometheus.NewDesc("ugos_bridge_container_memory_swap_bytes", "Swap memory usage by container in bytes.", containerLabels, nil),
		containerMemoryFailCount:        prometheus.NewDesc("ugos_bridge_container_memory_fail_count", "Memory allocation failures reported for the container.", containerLabels, nil),
		containerSpecMemoryLimit:        prometheus.NewDesc("ugos_bridge_container_spec_memory_limit_bytes", "Configured memory limit for the container in bytes.", containerLabels, nil),
		containerSpecMemorySwapLimit:    prometheus.NewDesc("ugos_bridge_container_spec_memory_swap_limit_bytes", "Configured swap-inclusive memory limit for the container in bytes.", containerLabels, nil),
		containerOOMKilled:              prometheus.NewDesc("ugos_bridge_container_oom_killed", "Whether Docker reports the container as OOM-killed.", containerLabels, nil),
		containerOOMEvents:              prometheus.NewDesc("ugos_bridge_container_oom_events_total", "Count of Docker OOM events observed for the container since bridge start.", containerLabels, nil),
		containerStartTime:              prometheus.NewDesc("ugos_bridge_container_start_time_seconds", "Container start time since Unix epoch in seconds.", containerLabels, nil),
		containerHealth:                 prometheus.NewDesc("ugos_bridge_container_health_status", "Container health status as a labeled info-style gauge.", []string{"container_id", "container", "project", "image", "state", "health"}, nil),
		containerPIDsCurrent:            prometheus.NewDesc("ugos_bridge_container_pids_current", "Current PID count inside the container.", containerLabels, nil),
		containerNetworkBytes:           prometheus.NewDesc("ugos_bridge_container_network_bytes_total", "Container network byte counters by interface and direction.", containerNetLabels, nil),
		containerNetworkPackets:         prometheus.NewDesc("ugos_bridge_container_network_packets_total", "Container network packet counters by interface and direction.", containerNetLabels, nil),
		containerNetworkErrors:          prometheus.NewDesc("ugos_bridge_container_network_errors_total", "Container network error counters by interface and direction.", containerNetLabels, nil),
		containerNetworkDrops:           prometheus.NewDesc("ugos_bridge_container_network_dropped_total", "Container network dropped packet counters by interface and direction.", containerNetLabels, nil),
		containerBlockIOBytes:           prometheus.NewDesc("ugos_bridge_container_blkio_bytes_total", "Container block I/O byte counters by operation.", containerOpLabels, nil),
		containerBlockIOOperations:      prometheus.NewDesc("ugos_bridge_container_blkio_operations_total", "Container block I/O operation counters by operation.", containerOpLabels, nil),
		containerBlockIOTime:            prometheus.NewDesc("ugos_bridge_container_blkio_time_seconds_total", "Container block I/O time counters in seconds by type.", containerTypeLabels, nil),
		containerFilesystemSize:         prometheus.NewDesc("ugos_bridge_container_filesystem_size_bytes", "Container filesystem sizes in bytes by type.", containerTypeLabels, nil),
		projectCPU:                      prometheus.NewDesc("ugos_bridge_project_cpu_usage_percent", "Aggregated CPU usage percentage by project.", projectLabels, nil),
		projectMemory:                   prometheus.NewDesc("ugos_bridge_project_memory_usage_bytes", "Aggregated memory usage by project in bytes.", projectLabels, nil),
		projectTotal:                    prometheus.NewDesc("ugos_bridge_project_total_containers", "Total containers in the project.", projectLabels, nil),
		projectRunning:                  prometheus.NewDesc("ugos_bridge_project_running_containers", "Running containers in the project.", projectLabels, nil),

		hostInfo:               prometheus.NewDesc("ugos_bridge_host_info", "Static host metadata.", []string{"host"}, nil),
		hostCPU:                prometheus.NewDesc("ugos_bridge_host_cpu_usage_percent", "Overall host CPU usage percent.", []string{"host"}, nil),
		hostCPUCore:            prometheus.NewDesc("ugos_bridge_host_cpu_core_usage_percent", "Per-core host CPU usage percent.", []string{"host", "cpu"}, nil),
		hostCPUFrequency:       prometheus.NewDesc("ugos_bridge_host_cpu_frequency_mhz", "Host CPU frequency in MHz by core and type.", []string{"host", "cpu", "type"}, nil),
		hostCPUGovernorInfo:    prometheus.NewDesc("ugos_bridge_host_cpu_governor_info", "Host CPU governor information by core.", []string{"host", "cpu", "governor"}, nil),
		hostLoad:               prometheus.NewDesc("ugos_bridge_host_load_average", "Host load average by window.", []string{"host", "window"}, nil),
		hostUptime:             prometheus.NewDesc("ugos_bridge_host_uptime_seconds", "Host uptime in seconds.", []string{"host"}, nil),
		hostContextSwitches:    prometheus.NewDesc("ugos_bridge_host_context_switches", "Host context switch count from /proc/stat.", []string{"host"}, nil),
		hostProcessesRunning:   prometheus.NewDesc("ugos_bridge_host_processes_running", "Host processes currently running.", []string{"host"}, nil),
		hostProcessesBlocked:   prometheus.NewDesc("ugos_bridge_host_processes_blocked", "Host processes currently blocked on I/O.", []string{"host"}, nil),
		hostMemory:             prometheus.NewDesc("ugos_bridge_host_memory_bytes", "Host memory values in bytes by type.", []string{"host", "type"}, nil),
		hostFilesystemBytes:    prometheus.NewDesc("ugos_bridge_host_filesystem_bytes", "Host filesystem values in bytes by type.", []string{"host", "filesystem", "mountpoint", "source", "fstype", "array", "type"}, nil),
		hostFilesystemInodes:   prometheus.NewDesc("ugos_bridge_host_filesystem_inodes", "Host filesystem inode values by type.", []string{"host", "filesystem", "mountpoint", "source", "fstype", "array", "type"}, nil),
		hostFilesystemReadOnly: prometheus.NewDesc("ugos_bridge_host_filesystem_readonly", "Whether a host filesystem is read-only.", []string{"host", "filesystem", "mountpoint", "source", "fstype", "array"}, nil),
		hostDiskInfo:           prometheus.NewDesc("ugos_bridge_host_disk_info", "Static host disk metadata.", []string{"host", "disk", "type", "vendor", "model", "serial"}, nil),
		hostDiskSize:           prometheus.NewDesc("ugos_bridge_host_disk_size_bytes", "Host disk size in bytes.", diskLabels, nil),
		hostDiskReadBytes:      prometheus.NewDesc("ugos_bridge_host_disk_read_bytes_per_second", "Host disk read throughput in bytes per second.", diskLabels, nil),
		hostDiskWriteBytes:     prometheus.NewDesc("ugos_bridge_host_disk_write_bytes_per_second", "Host disk write throughput in bytes per second.", diskLabels, nil),
		hostDiskReadIOPS:       prometheus.NewDesc("ugos_bridge_host_disk_read_iops", "Host disk read IOPS.", diskLabels, nil),
		hostDiskWriteIOPS:      prometheus.NewDesc("ugos_bridge_host_disk_write_iops", "Host disk write IOPS.", diskLabels, nil),
		hostDiskBusy:           prometheus.NewDesc("ugos_bridge_host_disk_busy_percent", "Host disk busy percentage.", diskLabels, nil),
		hostArraySize:          prometheus.NewDesc("ugos_bridge_host_array_size_bytes", "Host md array size in bytes.", []string{"host", "array", "level", "state"}, nil),
		hostArrayDisks:         prometheus.NewDesc("ugos_bridge_host_array_disks", "Host md array disk counts by type.", []string{"host", "array", "level", "state", "type"}, nil),
		hostArraySync:          prometheus.NewDesc("ugos_bridge_host_array_sync_percent", "Host md array sync completion percentage.", []string{"host", "array", "level", "state", "action"}, nil),
		hostBondInfo:           prometheus.NewDesc("ugos_bridge_host_bond_info", "Static host bond metadata.", []string{"host", "bond", "mode", "active_slave", "primary", "mii_status", "state"}, nil),
		hostBondSpeed:          prometheus.NewDesc("ugos_bridge_host_bond_speed_mbps", "Host bond reported link speed in Mbps.", []string{"host", "bond"}, nil),
		hostBondCarrier:        prometheus.NewDesc("ugos_bridge_host_bond_carrier", "Whether the host bond carrier is up.", []string{"host", "bond"}, nil),
		hostBondSlaves:         prometheus.NewDesc("ugos_bridge_host_bond_slaves", "Host bond slave counts by type.", []string{"host", "bond", "type"}, nil),
		hostBondSlaveInfo:      prometheus.NewDesc("ugos_bridge_host_bond_slave_info", "Static host bond slave metadata.", []string{"host", "bond", "slave", "mii_status", "state", "duplex", "active"}, nil),
		hostBondSlaveSpeed:     prometheus.NewDesc("ugos_bridge_host_bond_slave_speed_mbps", "Host bond slave reported link speed in Mbps.", []string{"host", "bond", "slave"}, nil),
		hostBondSlaveCarrier:   prometheus.NewDesc("ugos_bridge_host_bond_slave_carrier", "Whether the host bond slave carrier is up.", []string{"host", "bond", "slave"}, nil),
		hostNetworkInfo:        prometheus.NewDesc("ugos_bridge_host_network_info", "Static host network interface metadata.", []string{"host", "interface", "mac", "state", "duplex"}, nil),
		hostNetworkSpeed:       prometheus.NewDesc("ugos_bridge_host_network_speed_mbps", "Host network interface reported link speed in Mbps.", []string{"host", "interface"}, nil),
		hostNetworkCarrier:     prometheus.NewDesc("ugos_bridge_host_network_carrier", "Whether the host network interface carrier is up.", []string{"host", "interface"}, nil),
		hostNetworkBytes:       prometheus.NewDesc("ugos_bridge_host_network_bytes", "Host network byte counters by direction.", []string{"host", "interface", "direction"}, nil),
		hostNetworkThroughput:  prometheus.NewDesc("ugos_bridge_host_network_bytes_per_second", "Host network throughput in bytes per second by direction.", []string{"host", "interface", "direction"}, nil),
		hostNetworkPackets:     prometheus.NewDesc("ugos_bridge_host_network_packets", "Host network packet counters by direction.", []string{"host", "interface", "direction"}, nil),
		hostNetworkErrors:      prometheus.NewDesc("ugos_bridge_host_network_errors", "Host network error counters by direction.", []string{"host", "interface", "direction"}, nil),
		hostNetworkDrops:       prometheus.NewDesc("ugos_bridge_host_network_dropped", "Host network dropped packet counters by direction.", []string{"host", "interface", "direction"}, nil),
		hostGPUInfo:            prometheus.NewDesc("ugos_bridge_host_gpu_info", "Static host GPU metadata.", []string{"host", "gpu", "driver", "vendor", "device"}, nil),
		hostGPUBusy:            prometheus.NewDesc("ugos_bridge_host_gpu_busy_percent", "Host GPU busy percentage when exposed by the driver.", []string{"host", "gpu", "driver"}, nil),
		hostGPUFrequency:       prometheus.NewDesc("ugos_bridge_host_gpu_frequency_mhz", "Host GPU frequencies in MHz by type.", []string{"host", "gpu", "driver", "type"}, nil),
		hostGPUEngine:          prometheus.NewDesc("ugos_bridge_host_gpu_engine_percent", "Host GPU engine utilisation percentages from intel_gpu_top.", []string{"host", "gpu", "driver", "engine", "type"}, nil),
		hostGPUStat:            prometheus.NewDesc("ugos_bridge_host_gpu_stat", "Host GPU stats from intel_gpu_top by type.", []string{"host", "gpu", "driver", "type"}, nil),
		hostTemperature:        prometheus.NewDesc("ugos_bridge_host_temperature_celsius", "Host temperature sensors in degrees Celsius.", []string{"host", "sensor", "chip", "label", "source", "device_type", "device"}, nil),
		hostFanSpeed:           prometheus.NewDesc("ugos_bridge_host_fan_speed_rpm", "Host fan speed sensors in RPM.", []string{"host", "sensor", "chip", "label", "source", "device_type", "device"}, nil),
		hostCoolingState:       prometheus.NewDesc("ugos_bridge_host_cooling_device_state", "Host thermal cooling device state by type.", []string{"host", "device", "type", "state"}, nil),
		hostCoolingPercent:     prometheus.NewDesc("ugos_bridge_host_cooling_device_percent", "Host thermal cooling device state normalized to percent when max_state is available.", []string{"host", "device", "type"}, nil),
		hostUPSInfo:            prometheus.NewDesc("ugos_bridge_host_ups_info", "Static UPS metadata discovered through NUT.", []string{"host", "ups", "manufacturer", "model", "serial"}, nil),
		hostUPSStatus:          prometheus.NewDesc("ugos_bridge_host_ups_status_info", "UPS status as a labeled info-style gauge.", []string{"host", "ups", "status"}, nil),
		hostUPSOnline:          prometheus.NewDesc("ugos_bridge_host_ups_online", "Whether the UPS reports online utility power.", []string{"host", "ups"}, nil),
		hostUPSOnBattery:       prometheus.NewDesc("ugos_bridge_host_ups_on_battery", "Whether the UPS reports running on battery.", []string{"host", "ups"}, nil),
		hostUPSLowBattery:      prometheus.NewDesc("ugos_bridge_host_ups_low_battery", "Whether the UPS reports a low battery condition.", []string{"host", "ups"}, nil),
		hostUPSCharge:          prometheus.NewDesc("ugos_bridge_host_ups_battery_charge_percent", "UPS battery charge percent.", []string{"host", "ups"}, nil),
		hostUPSRuntime:         prometheus.NewDesc("ugos_bridge_host_ups_battery_runtime_seconds", "Estimated UPS battery runtime in seconds.", []string{"host", "ups"}, nil),
		hostUPSVoltage:         prometheus.NewDesc("ugos_bridge_host_ups_voltage", "UPS voltage values by type.", []string{"host", "ups", "type"}, nil),
		hostUPSLoad:            prometheus.NewDesc("ugos_bridge_host_ups_load_percent", "UPS load percent.", []string{"host", "ups"}, nil),
		hostUPSPower:           prometheus.NewDesc("ugos_bridge_host_ups_power_watts", "UPS power values in watts by type.", []string{"host", "ups", "type"}, nil),
		hostUPSFrequency:       prometheus.NewDesc("ugos_bridge_host_ups_line_frequency_hz", "UPS line frequency in Hz.", []string{"host", "ups"}, nil),
		hostUPSTemperature:     prometheus.NewDesc("ugos_bridge_host_ups_temperature_celsius", "UPS temperature in degrees Celsius.", []string{"host", "ups"}, nil),
		hostProcessCount:       prometheus.NewDesc("ugos_bridge_host_process_group_count", "Number of OS processes in a grouped host software entry. Exported for the top host software groups by CPU usage.", []string{"host", "software"}, nil),
		hostProcessCPU:         prometheus.NewDesc("ugos_bridge_host_process_group_cpu_usage_percent", "CPU usage percentage for a grouped host software entry. Exported for the top host software groups by CPU usage.", []string{"host", "software"}, nil),
		hostProcessMemory:      prometheus.NewDesc("ugos_bridge_host_process_group_memory_bytes", "Resident memory usage for a grouped host software entry. Exported for the top host software groups by CPU usage.", []string{"host", "software"}, nil),
		hostProcessCPUTime:     prometheus.NewDesc("ugos_bridge_host_process_group_cpu_time_seconds", "Accumulated CPU time for a grouped host software entry. Exported for the top host software groups by CPU usage.", []string{"host", "software"}, nil),
		hostVMInfo:             prometheus.NewDesc("ugos_bridge_host_vm_info", "Static virtual machine metadata discovered from libvirt.", []string{"host", "ugos_vm_id", "vm", "source_name", "state", "iso_path"}, nil),
		hostVMRunning:          prometheus.NewDesc("ugos_bridge_host_vm_running", "Whether the virtual machine is running (1) or not (0).", vmLabels, nil),
		hostVMVCPUs:            prometheus.NewDesc("ugos_bridge_host_vm_vcpus", "Configured or current virtual CPU count for the virtual machine.", vmLabels, nil),
		hostVMCPU:              prometheus.NewDesc("ugos_bridge_host_vm_cpu_usage_percent", "Virtual machine CPU usage percentage based on libvirt cpu.time deltas.", vmLabels, nil),
		hostVMCPUTime:          prometheus.NewDesc("ugos_bridge_host_vm_cpu_time_seconds", "Virtual machine accumulated CPU time in seconds.", vmLabels, nil),
		hostVMMemory:           prometheus.NewDesc("ugos_bridge_host_vm_memory_bytes", "Virtual machine memory values in bytes by type.", []string{"host", "ugos_vm_id", "vm", "type"}, nil),
		hostVMBlockBytes:       prometheus.NewDesc("ugos_bridge_host_vm_block_bytes_total", "Virtual machine aggregate block I/O counters by direction.", []string{"host", "ugos_vm_id", "vm", "direction"}, nil),
		hostVMNetworkBytes:     prometheus.NewDesc("ugos_bridge_host_vm_network_bytes_total", "Virtual machine aggregate network byte counters by direction.", []string{"host", "ugos_vm_id", "vm", "direction"}, nil),

		up:             prometheus.NewDesc("ugos_bridge_up", "Whether the last collection succeeded.", nil, nil),
		lastCollection: prometheus.NewDesc("ugos_bridge_last_collection_timestamp_seconds", "Unix timestamp of the last collection attempt.", nil, nil),
		statsErrors:    prometheus.NewDesc("ugos_bridge_container_stats_errors", "Number of container stats fetches that failed during the last collection.", nil, nil),
	}

	m.state.Store(&metricsState{})
	registry.MustRegister(m)
	return m
}

// Update atomically publishes a new snapshot for subsequent Prometheus scrapes.
// On a transient collection error, ugos_bridge_up transitions to 0 while the
// last successful snapshot stays intact so scrapers do not see sudden series drops.
func (m *Metrics) Update(snapshot model.Snapshot, err error) {
	nowUnix := float64(time.Now().Unix())
	prev := m.state.Load()
	if err != nil {
		next := &metricsState{
			up:             0,
			lastCollection: nowUnix,
			statsErrors:    0,
		}
		if prev != nil && prev.hasSnapshot {
			next.snapshot = prev.snapshot
			next.hasSnapshot = true
		}
		m.state.Store(next)
		return
	}

	lastCollection := nowUnix
	if !snapshot.CollectedAt.IsZero() {
		lastCollection = float64(snapshot.CollectedAt.Unix())
	}
	m.state.Store(&metricsState{
		snapshot:       snapshot,
		hasSnapshot:    true,
		up:             1,
		lastCollection: lastCollection,
		statsErrors:    float64(snapshot.ContainerStatsError),
	})
}

func (m *Metrics) Describe(ch chan<- *prometheus.Desc) {
	for _, desc := range []*prometheus.Desc{
		m.containerCPU,
		m.containerMemory,
		m.containerMemoryLimit,
		m.containerRunning,
		m.containerStatsOK,
		m.containerCPUSeconds,
		m.containerCPUUserSeconds,
		m.containerCPUSystemSeconds,
		m.containerCPUCFSPeriods,
		m.containerCPUCFSThrottledPeriods,
		m.containerCPUCFSThrottledSeconds,
		m.containerSpecCPUQuota,
		m.containerSpecCPUPeriod,
		m.containerSpecCPUShares,
		m.containerMemoryRaw,
		m.containerMemoryWorkingSet,
		m.containerMemoryMaxUsage,
		m.containerMemoryRSS,
		m.containerMemoryCache,
		m.containerMemorySwap,
		m.containerMemoryFailCount,
		m.containerSpecMemoryLimit,
		m.containerSpecMemorySwapLimit,
		m.containerOOMKilled,
		m.containerOOMEvents,
		m.containerStartTime,
		m.containerHealth,
		m.containerPIDsCurrent,
		m.containerNetworkBytes,
		m.containerNetworkPackets,
		m.containerNetworkErrors,
		m.containerNetworkDrops,
		m.containerBlockIOBytes,
		m.containerBlockIOOperations,
		m.containerBlockIOTime,
		m.containerFilesystemSize,
		m.projectCPU,
		m.projectMemory,
		m.projectTotal,
		m.projectRunning,
		m.hostInfo,
		m.hostCPU,
		m.hostCPUCore,
		m.hostCPUFrequency,
		m.hostCPUGovernorInfo,
		m.hostLoad,
		m.hostUptime,
		m.hostContextSwitches,
		m.hostProcessesRunning,
		m.hostProcessesBlocked,
		m.hostMemory,
		m.hostFilesystemBytes,
		m.hostFilesystemInodes,
		m.hostFilesystemReadOnly,
		m.hostDiskInfo,
		m.hostDiskSize,
		m.hostDiskReadBytes,
		m.hostDiskWriteBytes,
		m.hostDiskReadIOPS,
		m.hostDiskWriteIOPS,
		m.hostDiskBusy,
		m.hostArraySize,
		m.hostArrayDisks,
		m.hostArraySync,
		m.hostBondInfo,
		m.hostBondSpeed,
		m.hostBondCarrier,
		m.hostBondSlaves,
		m.hostBondSlaveInfo,
		m.hostBondSlaveSpeed,
		m.hostBondSlaveCarrier,
		m.hostNetworkInfo,
		m.hostNetworkSpeed,
		m.hostNetworkCarrier,
		m.hostNetworkBytes,
		m.hostNetworkThroughput,
		m.hostNetworkPackets,
		m.hostNetworkErrors,
		m.hostNetworkDrops,
		m.hostGPUInfo,
		m.hostGPUBusy,
		m.hostGPUFrequency,
		m.hostGPUEngine,
		m.hostGPUStat,
		m.hostTemperature,
		m.hostFanSpeed,
		m.hostCoolingState,
		m.hostCoolingPercent,
		m.hostUPSInfo,
		m.hostUPSStatus,
		m.hostUPSOnline,
		m.hostUPSOnBattery,
		m.hostUPSLowBattery,
		m.hostUPSCharge,
		m.hostUPSRuntime,
		m.hostUPSVoltage,
		m.hostUPSLoad,
		m.hostUPSPower,
		m.hostUPSFrequency,
		m.hostUPSTemperature,
		m.hostProcessCount,
		m.hostProcessCPU,
		m.hostProcessMemory,
		m.hostProcessCPUTime,
		m.hostVMInfo,
		m.hostVMRunning,
		m.hostVMVCPUs,
		m.hostVMCPU,
		m.hostVMCPUTime,
		m.hostVMMemory,
		m.hostVMBlockBytes,
		m.hostVMNetworkBytes,
		m.up,
		m.lastCollection,
		m.statsErrors,
	} {
		ch <- desc
	}
}

func (m *Metrics) Collect(ch chan<- prometheus.Metric) {
	state := m.state.Load()
	if state == nil {
		return
	}

	emit := func(desc *prometheus.Desc, value float64, labels ...string) {
		ch <- prometheus.MustNewConstMetric(desc, prometheus.GaugeValue, value, labels...)
	}

	emit(m.up, state.up)
	emit(m.lastCollection, state.lastCollection)
	emit(m.statsErrors, state.statsErrors)

	if !state.hasSnapshot {
		return
	}

	snapshot := state.snapshot
	for _, container := range snapshot.Containers {
		labels := containerLabelValues(container)
		emit(m.containerRunning, boolToFloat(container.Running), labels...)
		emit(m.containerStatsOK, boolToFloat(container.StatsCollected), labels...)
		if container.StatsCollected {
			emit(m.containerCPU, container.CPUPercent, labels...)
			emit(m.containerMemory, float64(container.MemoryUsageBytes), labels...)
			emit(m.containerMemoryLimit, float64(container.MemoryLimitBytes), labels...)
		}
		if container.Detailed == nil {
			continue
		}

		detailed := container.Detailed
		emit(m.containerCPUSeconds, detailed.CPU.UsageSecondsTotal, labels...)
		emit(m.containerCPUUserSeconds, detailed.CPU.UserSecondsTotal, labels...)
		emit(m.containerCPUSystemSeconds, detailed.CPU.SystemSecondsTotal, labels...)
		emit(m.containerCPUCFSPeriods, float64(detailed.CPU.CFSPeriodsTotal), labels...)
		emit(m.containerCPUCFSThrottledPeriods, float64(detailed.CPU.CFSThrottledPeriodsTotal), labels...)
		emit(m.containerCPUCFSThrottledSeconds, detailed.CPU.CFSThrottledSecondsTotal, labels...)
		emit(m.containerMemoryRaw, float64(detailed.Memory.UsageBytes), labels...)
		emit(m.containerMemoryWorkingSet, float64(detailed.Memory.WorkingSetBytes), labels...)
		emit(m.containerMemoryMaxUsage, float64(detailed.Memory.MaxUsageBytes), labels...)
		emit(m.containerMemoryRSS, float64(detailed.Memory.RSSBytes), labels...)
		emit(m.containerMemoryCache, float64(detailed.Memory.CacheBytes), labels...)
		emit(m.containerMemorySwap, float64(detailed.Memory.SwapBytes), labels...)
		emit(m.containerMemoryFailCount, float64(detailed.Memory.FailCount), labels...)
		emit(m.containerOOMEvents, float64(detailed.OOMEvents), labels...)
		emit(m.containerPIDsCurrent, float64(detailed.PIDsCurrent), labels...)
		if detailed.InspectFound {
			emit(m.containerSpecCPUQuota, float64(detailed.CPU.QuotaMicroseconds), labels...)
			emit(m.containerSpecCPUPeriod, float64(detailed.CPU.PeriodMicroseconds), labels...)
			emit(m.containerSpecCPUShares, float64(detailed.CPU.Shares), labels...)
			emit(m.containerSpecMemoryLimit, float64(detailed.Memory.LimitBytes), labels...)
			emit(m.containerSpecMemorySwapLimit, float64(detailed.Memory.SwapLimitBytes), labels...)
			emit(m.containerOOMKilled, boolToFloat(detailed.OOMKilled), labels...)
			if !detailed.StartedAt.IsZero() {
				emit(m.containerStartTime, float64(detailed.StartedAt.Unix()), labels...)
			}
			if detailed.HealthStatus != "" {
				emit(m.containerHealth, 1, appendLabels(labels, detailed.HealthStatus)...)
			}
		}

		for _, network := range detailed.Network.Interfaces {
			rxLabels := appendLabels(labels, network.Name, "receive")
			txLabels := appendLabels(labels, network.Name, "transmit")
			emit(m.containerNetworkBytes, float64(network.RxBytesTotal), rxLabels...)
			emit(m.containerNetworkBytes, float64(network.TxBytesTotal), txLabels...)
			emit(m.containerNetworkPackets, float64(network.RxPacketsTotal), rxLabels...)
			emit(m.containerNetworkPackets, float64(network.TxPacketsTotal), txLabels...)
			emit(m.containerNetworkErrors, float64(network.RxErrorsTotal), rxLabels...)
			emit(m.containerNetworkErrors, float64(network.TxErrorsTotal), txLabels...)
			emit(m.containerNetworkDrops, float64(network.RxDroppedTotal), rxLabels...)
			emit(m.containerNetworkDrops, float64(network.TxDroppedTotal), txLabels...)
		}

		emit(m.containerBlockIOBytes, float64(detailed.BlockIO.ReadBytesTotal), appendLabels(labels, "read")...)
		emit(m.containerBlockIOBytes, float64(detailed.BlockIO.WriteBytesTotal), appendLabels(labels, "write")...)
		emit(m.containerBlockIOOperations, float64(detailed.BlockIO.ReadOperationsTotal), appendLabels(labels, "read")...)
		emit(m.containerBlockIOOperations, float64(detailed.BlockIO.WriteOperationsTotal), appendLabels(labels, "write")...)
		emit(m.containerBlockIOTime, detailed.BlockIO.IOTimeSecondsTotal, appendLabels(labels, "io")...)
		emit(m.containerBlockIOTime, detailed.BlockIO.WaitTimeSecondsTotal, appendLabels(labels, "wait")...)
		emit(m.containerBlockIOTime, detailed.BlockIO.ServiceTimeSecondsTotal, appendLabels(labels, "service")...)

		if detailed.Filesystem.WritableLayerPresent {
			emit(m.containerFilesystemSize, float64(detailed.Filesystem.WritableLayerBytes), appendLabels(labels, "writable")...)
		}
		if detailed.Filesystem.RootFSPresent {
			emit(m.containerFilesystemSize, float64(detailed.Filesystem.RootFSBytes), appendLabels(labels, "rootfs")...)
		}
	}

	for _, project := range snapshot.Projects {
		labels := projectLabelValues(project)
		emit(m.projectCPU, project.CPUPercent, labels...)
		emit(m.projectMemory, float64(project.MemoryUsageBytes), labels...)
		emit(m.projectTotal, float64(project.TotalContainers), labels...)
		emit(m.projectRunning, float64(project.RunningContainers), labels...)
	}

	if snapshot.Host == nil {
		return
	}

	hostName := snapshot.Host.Name
	emit(m.hostInfo, 1, hostName)
	emit(m.hostCPU, snapshot.Host.CPU.UsagePercent, hostName)
	emit(m.hostUptime, snapshot.Host.CPU.UptimeSeconds, hostName)
	emit(m.hostContextSwitches, float64(snapshot.Host.CPU.ContextSwitches), hostName)
	emit(m.hostProcessesRunning, float64(snapshot.Host.CPU.ProcessesRunning), hostName)
	emit(m.hostProcessesBlocked, float64(snapshot.Host.CPU.ProcessesBlocked), hostName)
	emit(m.hostLoad, snapshot.Host.CPU.Load1, hostName, "1m")
	emit(m.hostLoad, snapshot.Host.CPU.Load5, hostName, "5m")
	emit(m.hostLoad, snapshot.Host.CPU.Load15, hostName, "15m")

	for _, core := range snapshot.Host.CPU.CoreUsage {
		emit(m.hostCPUCore, core.UsagePercent, hostName, core.Name)
		if core.CurrentMHz > 0 {
			emit(m.hostCPUFrequency, core.CurrentMHz, hostName, core.Name, "current")
		}
		if core.MinMHz > 0 {
			emit(m.hostCPUFrequency, core.MinMHz, hostName, core.Name, "min")
		}
		if core.MaxMHz > 0 {
			emit(m.hostCPUFrequency, core.MaxMHz, hostName, core.Name, "max")
		}
		if core.Governor != "" {
			emit(m.hostCPUGovernorInfo, 1, hostName, core.Name, core.Governor)
		}
	}

	emit(m.hostMemory, float64(snapshot.Host.Memory.TotalBytes), hostName, "total")
	emit(m.hostMemory, float64(snapshot.Host.Memory.UsedBytes), hostName, "used")
	emit(m.hostMemory, float64(snapshot.Host.Memory.FreeBytes), hostName, "free")
	emit(m.hostMemory, float64(snapshot.Host.Memory.AvailableBytes), hostName, "available")
	emit(m.hostMemory, float64(snapshot.Host.Memory.CachedBytes), hostName, "cached")
	emit(m.hostMemory, float64(snapshot.Host.Memory.BuffersBytes), hostName, "buffers")
	emit(m.hostMemory, float64(snapshot.Host.Memory.SwapTotalBytes), hostName, "swap_total")
	emit(m.hostMemory, float64(snapshot.Host.Memory.SwapUsedBytes), hostName, "swap_used")
	emit(m.hostMemory, float64(snapshot.Host.Memory.SwapFreeBytes), hostName, "swap_free")

	for _, fs := range snapshot.Host.Filesystems {
		labels := []string{hostName, fs.Name, fs.Name, fs.Source, fs.FSType, fs.Array}
		emit(m.hostFilesystemBytes, float64(fs.TotalBytes), appendLabels(labels, "total")...)
		emit(m.hostFilesystemBytes, float64(fs.UsedBytes), appendLabels(labels, "used")...)
		emit(m.hostFilesystemBytes, float64(fs.FreeBytes), appendLabels(labels, "free")...)
		emit(m.hostFilesystemBytes, float64(fs.AvailableBytes), appendLabels(labels, "available")...)
		emit(m.hostFilesystemInodes, float64(fs.FilesTotal), appendLabels(labels, "total")...)
		emit(m.hostFilesystemInodes, float64(fs.FilesUsed), appendLabels(labels, "used")...)
		emit(m.hostFilesystemInodes, float64(fs.FilesFree), appendLabels(labels, "free")...)
		emit(m.hostFilesystemReadOnly, boolToFloat(fs.ReadOnly), hostName, fs.Name, fs.Name, fs.Source, fs.FSType, fs.Array)
	}

	for _, disk := range snapshot.Host.Disks {
		labels := []string{hostName, disk.Name, disk.Type}
		emit(m.hostDiskInfo, 1, hostName, disk.Name, disk.Type, disk.Vendor, disk.Model, disk.Serial)
		emit(m.hostDiskSize, float64(disk.SizeBytes), labels...)
		emit(m.hostDiskReadBytes, disk.ReadBytesPerSec, labels...)
		emit(m.hostDiskWriteBytes, disk.WriteBytesPerSec, labels...)
		emit(m.hostDiskReadIOPS, disk.ReadIOPS, labels...)
		emit(m.hostDiskWriteIOPS, disk.WriteIOPS, labels...)
		emit(m.hostDiskBusy, disk.BusyPercent, labels...)
	}

	for _, array := range snapshot.Host.Arrays {
		labels := []string{hostName, array.Name, array.Level, array.State}
		emit(m.hostArraySize, float64(array.SizeBytes), labels...)
		emit(m.hostArrayDisks, float64(array.DisksTotal), appendLabels(labels, "total")...)
		emit(m.hostArrayDisks, float64(array.DisksActive), appendLabels(labels, "active")...)
		emit(m.hostArrayDisks, float64(array.DisksFailed), appendLabels(labels, "failed")...)
		emit(m.hostArrayDisks, float64(array.DisksSpare), appendLabels(labels, "spare")...)
		emit(m.hostArrayDisks, float64(array.DegradedDisks), appendLabels(labels, "degraded")...)
		emit(m.hostArraySync, array.SyncCompletedPercent, hostName, array.Name, array.Level, array.State, array.SyncAction)
	}

	for _, bond := range snapshot.Host.Bonds {
		emit(m.hostBondInfo, 1, hostName, bond.Name, bond.Mode, bond.ActiveSlave, bond.Primary, bond.MIIStatus, bond.OperState)
		emit(m.hostBondSpeed, float64(max(bond.SpeedMbps, 0)), hostName, bond.Name)
		emit(m.hostBondCarrier, boolToFloat(bond.Carrier), hostName, bond.Name)
		emit(m.hostBondSlaves, float64(len(bond.Slaves)), hostName, bond.Name, "total")
		activeCount := 0
		upCount := 0
		for _, slave := range bond.Slaves {
			if slave.Active {
				activeCount++
			}
			if slave.Carrier {
				upCount++
			}
			activeLabel := "0"
			if slave.Active {
				activeLabel = "1"
			}
			emit(m.hostBondSlaveInfo, 1, hostName, bond.Name, slave.Name, slave.MIIStatus, slave.OperState, slave.Duplex, activeLabel)
			emit(m.hostBondSlaveSpeed, float64(max(slave.SpeedMbps, 0)), hostName, bond.Name, slave.Name)
			emit(m.hostBondSlaveCarrier, boolToFloat(slave.Carrier), hostName, bond.Name, slave.Name)
		}
		emit(m.hostBondSlaves, float64(activeCount), hostName, bond.Name, "active")
		emit(m.hostBondSlaves, float64(upCount), hostName, bond.Name, "up")
	}

	for _, network := range snapshot.Host.Networks {
		emit(m.hostNetworkInfo, 1, hostName, network.Name, network.MAC, network.OperState, network.Duplex)
		emit(m.hostNetworkSpeed, float64(max(network.SpeedMbps, 0)), hostName, network.Name)
		emit(m.hostNetworkCarrier, boolToFloat(network.Carrier), hostName, network.Name)
		emit(m.hostNetworkBytes, float64(network.RxBytesTotal), hostName, network.Name, "receive")
		emit(m.hostNetworkBytes, float64(network.TxBytesTotal), hostName, network.Name, "transmit")
		emit(m.hostNetworkThroughput, network.RxBytesPerSec, hostName, network.Name, "receive")
		emit(m.hostNetworkThroughput, network.TxBytesPerSec, hostName, network.Name, "transmit")
		emit(m.hostNetworkPackets, float64(network.RxPacketsTotal), hostName, network.Name, "receive")
		emit(m.hostNetworkPackets, float64(network.TxPacketsTotal), hostName, network.Name, "transmit")
		emit(m.hostNetworkErrors, float64(network.RxErrorsTotal), hostName, network.Name, "receive")
		emit(m.hostNetworkErrors, float64(network.TxErrorsTotal), hostName, network.Name, "transmit")
		emit(m.hostNetworkDrops, float64(network.RxDroppedTotal), hostName, network.Name, "receive")
		emit(m.hostNetworkDrops, float64(network.TxDroppedTotal), hostName, network.Name, "transmit")
	}

	for _, gpu := range snapshot.Host.GPUs {
		emit(m.hostGPUInfo, 1, hostName, gpu.Name, gpu.Driver, gpu.Vendor, gpu.Device)
		if gpu.BusyAvailable {
			emit(m.hostGPUBusy, gpu.BusyPercent, hostName, gpu.Name, gpu.Driver)
		}
		emit(m.hostGPUFrequency, float64(gpu.CurrentMHz), hostName, gpu.Name, gpu.Driver, "current")
		emit(m.hostGPUFrequency, float64(gpu.MaxMHz), hostName, gpu.Name, gpu.Driver, "max")
		emit(m.hostGPUFrequency, float64(gpu.BoostMHz), hostName, gpu.Name, gpu.Driver, "boost")
		if gpu.IntelTop != nil {
			emit(m.hostGPUStat, gpu.IntelTop.ActualMHz, hostName, gpu.Name, gpu.Driver, "frequency_actual_mhz")
			emit(m.hostGPUStat, gpu.IntelTop.RequestedMHz, hostName, gpu.Name, gpu.Driver, "frequency_requested_mhz")
			emit(m.hostGPUStat, gpu.IntelTop.IMCReadsMiBPerSec, hostName, gpu.Name, gpu.Driver, "imc_bandwidth_reads_mib_per_second")
			emit(m.hostGPUStat, gpu.IntelTop.IMCWritesMiBPerSec, hostName, gpu.Name, gpu.Driver, "imc_bandwidth_writes_mib_per_second")
			emit(m.hostGPUStat, gpu.IntelTop.InterruptsPerSec, hostName, gpu.Name, gpu.Driver, "interrupts_per_second")
			emit(m.hostGPUStat, gpu.IntelTop.PeriodMilliseconds, hostName, gpu.Name, gpu.Driver, "period_milliseconds")
			emit(m.hostGPUStat, gpu.IntelTop.GPUPowerWatts, hostName, gpu.Name, gpu.Driver, "power_gpu_watts")
			emit(m.hostGPUStat, gpu.IntelTop.PackagePowerWatts, hostName, gpu.Name, gpu.Driver, "power_package_watts")
			emit(m.hostGPUStat, gpu.IntelTop.RC6Percent, hostName, gpu.Name, gpu.Driver, "rc6_percent")
			for _, engine := range gpu.IntelTop.Engines {
				emit(m.hostGPUEngine, engine.BusyPercent, hostName, gpu.Name, gpu.Driver, engine.Name, "busy")
				emit(m.hostGPUEngine, engine.SemaPercent, hostName, gpu.Name, gpu.Driver, engine.Name, "sema")
				emit(m.hostGPUEngine, engine.WaitPercent, hostName, gpu.Name, gpu.Driver, engine.Name, "wait")
			}
		}
	}

	for _, sensor := range snapshot.Host.Sensors {
		labels := []string{hostName, sensor.Name, sensor.Chip, sensor.Label, sensor.Source, sensor.DeviceType, sensor.DeviceName}
		switch sensor.Kind {
		case "temperature":
			emit(m.hostTemperature, sensor.Value, labels...)
		case "fan":
			emit(m.hostFanSpeed, sensor.Value, labels...)
		}
	}

	for _, cooling := range snapshot.Host.Cooling {
		emit(m.hostCoolingState, float64(cooling.CurState), hostName, cooling.Name, cooling.Type, "current")
		emit(m.hostCoolingState, float64(cooling.MaxState), hostName, cooling.Name, cooling.Type, "max")
		if cooling.MaxState > 0 {
			emit(m.hostCoolingPercent, cooling.Percent, hostName, cooling.Name, cooling.Type)
		}
	}

	for _, ups := range snapshot.Host.UPSs {
		labels := []string{hostName, ups.Name}
		emit(m.hostUPSInfo, 1, hostName, ups.Name, ups.Manufacturer, ups.Model, ups.Serial)
		if ups.Status != "" {
			emit(m.hostUPSStatus, 1, hostName, ups.Name, ups.Status)
		}
		emit(m.hostUPSOnline, boolToFloat(ups.Online), labels...)
		emit(m.hostUPSOnBattery, boolToFloat(ups.OnBattery), labels...)
		emit(m.hostUPSLowBattery, boolToFloat(ups.LowBattery), labels...)
		if ups.BatteryChargeAvailable {
			emit(m.hostUPSCharge, ups.BatteryChargePercent, labels...)
		}
		if ups.BatteryRuntimeAvailable {
			emit(m.hostUPSRuntime, ups.BatteryRuntimeSeconds, labels...)
		}
		if ups.BatteryVoltageAvailable {
			emit(m.hostUPSVoltage, ups.BatteryVoltage, hostName, ups.Name, "battery")
		}
		if ups.InputVoltageAvailable {
			emit(m.hostUPSVoltage, ups.InputVoltage, hostName, ups.Name, "input")
		}
		if ups.OutputVoltageAvailable {
			emit(m.hostUPSVoltage, ups.OutputVoltage, hostName, ups.Name, "output")
		}
		if ups.LoadPercentAvailable {
			emit(m.hostUPSLoad, ups.LoadPercent, labels...)
		}
		if ups.RealPowerWattsAvailable {
			emit(m.hostUPSPower, ups.RealPowerWatts, hostName, ups.Name, "real")
		}
		if ups.NominalRealPowerWattsAvailable {
			emit(m.hostUPSPower, ups.NominalRealPowerWatts, hostName, ups.Name, "nominal_real")
		}
		if ups.LineFrequencyHzAvailable {
			emit(m.hostUPSFrequency, ups.LineFrequencyHz, labels...)
		}
		if ups.TemperatureCelsiusAvailable {
			emit(m.hostUPSTemperature, ups.TemperatureCelsius, labels...)
		}
	}

	processes := snapshot.Host.Processes
	if len(processes) > 10 {
		processes = processes[:10]
	}
	for _, process := range processes {
		labels := []string{hostName, process.Name}
		emit(m.hostProcessCount, float64(process.ProcessCount), labels...)
		emit(m.hostProcessCPU, process.CPUPercent, labels...)
		emit(m.hostProcessMemory, float64(process.MemoryBytes), labels...)
		emit(m.hostProcessCPUTime, process.CPUTimeSeconds, labels...)
	}

	for _, vm := range snapshot.Host.VMs {
		labels := []string{hostName, vm.UGOSVMID, vm.Name}
		emit(m.hostVMInfo, 1, hostName, vm.UGOSVMID, vm.Name, vm.SourceName, vm.State, vm.ISOPath)
		emit(m.hostVMRunning, boolToFloat(vm.Running), labels...)
		emit(m.hostVMVCPUs, float64(vm.VCPUs), labels...)
		emit(m.hostVMCPU, vm.CPUPercent, labels...)
		emit(m.hostVMCPUTime, vm.CPUTimeSeconds, labels...)
		emit(m.hostVMMemory, float64(vmMemoryUsageBytes(vm)), appendLabels(labels, "used")...)
		emit(m.hostVMMemory, float64(vm.MemoryBytes), appendLabels(labels, "current")...)
		emit(m.hostVMMemory, float64(vm.MaxMemoryBytes), appendLabels(labels, "maximum")...)
		emit(m.hostVMMemory, float64(vm.MemoryAvailBytes), appendLabels(labels, "available")...)
		emit(m.hostVMMemory, float64(vm.MemoryUnusedBytes), appendLabels(labels, "unused")...)
		emit(m.hostVMMemory, float64(vm.MemoryRSSBytes), appendLabels(labels, "rss")...)
		emit(m.hostVMBlockBytes, float64(vm.DiskReadBytes), appendLabels(labels, "read")...)
		emit(m.hostVMBlockBytes, float64(vm.DiskWriteBytes), appendLabels(labels, "write")...)
		emit(m.hostVMNetworkBytes, float64(vm.NetworkRxBytes), appendLabels(labels, "receive")...)
		emit(m.hostVMNetworkBytes, float64(vm.NetworkTxBytes), appendLabels(labels, "transmit")...)
	}
}

func appendLabels(base []string, extra ...string) []string {
	out := make([]string, 0, len(base)+len(extra))
	out = append(out, base...)
	out = append(out, extra...)
	return out
}

func projectLabelValues(project model.ProjectSnapshot) []string {
	return []string{
		project.Name,
		strconv.Itoa(project.RunningContainers),
		strconv.Itoa(project.TotalContainers),
	}
}

func containerLabelValues(container model.ContainerSnapshot) []string {
	return []string{container.ID, container.Name, container.Project, container.Image, container.State}
}

func vmMemoryUsageBytes(vm model.VirtualMachineSnapshot) uint64 {
	if !vm.Running {
		return 0
	}
	if vm.MemoryUsageBytes > 0 {
		return vm.MemoryUsageBytes
	}
	return vm.MemoryBytes
}

func boolToFloat(value bool) float64 {
	if value {
		return 1
	}
	return 0
}
