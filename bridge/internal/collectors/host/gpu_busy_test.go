package hostcollector

import (
	"testing"

	"github.com/RCooLeR/UgosBridge/bridge/internal/model"
)

func TestMaxGPUEngineBusyPercent(t *testing.T) {
	t.Run("returns highest engine utilization", func(t *testing.T) {
		value, ok := maxGPUEngineBusyPercent([]model.GPUEngineSnapshot{
			{Name: "render", BusyPercent: 63.2},
			{Name: "blitter", BusyPercent: 17.4},
			{Name: "video", BusyPercent: 48.9},
			{Name: "video-enhance", BusyPercent: 22.1},
		})
		if !ok {
			t.Fatal("expected GPU engine busy aggregate")
		}
		if value != 63.2 {
			t.Fatalf("expected max busy percent 63.2, got %v", value)
		}
	})

	t.Run("clamps invalid high values", func(t *testing.T) {
		value, ok := maxGPUEngineBusyPercent([]model.GPUEngineSnapshot{
			{Name: "render", BusyPercent: 140},
			{Name: "video", BusyPercent: 40},
		})
		if !ok {
			t.Fatal("expected GPU engine busy aggregate")
		}
		if value != 100 {
			t.Fatalf("expected clamped max busy percent 100, got %v", value)
		}
	})

	t.Run("reports missing when no engines exist", func(t *testing.T) {
		if _, ok := maxGPUEngineBusyPercent(nil); ok {
			t.Fatal("expected missing aggregate for empty engine list")
		}
	})
}

func TestParseIntelGPUTopSample(t *testing.T) {
	t.Run("parses Debian 13 JSON array stream prefix", func(t *testing.T) {
		raw := "[\n{\n  \"engines\": {\n    \"Render/3D\": { \"busy\": 42.5 }\n  }\n},"
		sample, ok := parseIntelGPUTopSample(raw)
		if !ok {
			t.Fatal("parseIntelGPUTopSample() ok = false, want true")
		}
		if got := sample.Engines["Render/3D"].Busy; got != 42.5 {
			t.Fatalf("Render/3D busy = %v, want 42.5", got)
		}
	})

	t.Run("parses legacy object stream", func(t *testing.T) {
		raw := "{\"engines\": {\"Video\": {\"busy\": 18.2}}},"
		sample, ok := parseIntelGPUTopSample(raw)
		if !ok {
			t.Fatal("parseIntelGPUTopSample() ok = false, want true")
		}
		if got := sample.Engines["Video"].Busy; got != 18.2 {
			t.Fatalf("Video busy = %v, want 18.2", got)
		}
	})

	t.Run("rejects incomplete object", func(t *testing.T) {
		if _, ok := parseIntelGPUTopSample("[\n{\"engines\":"); ok {
			t.Fatal("parseIntelGPUTopSample() ok = true for incomplete JSON")
		}
	})
}
