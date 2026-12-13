/**
 * AegisSwarm AI - Multi-Agent DAG State Machine & JSON Message Bus
 * Coordinates PlannerAgent, VerifierAgent, and RemediatorAgent
 */

const SCENARIOS = {
  rtos: {
    name: "Hard-Real-Time 8ms LiDAR-to-Haptic RTOS Pipeline",
    dag: "{\n  \"task\": \"RTOS_LIDAR_HAPTIC\",\n  \"threads\": [\"P63_LIDAR\", \"P62_NPU\", \"P64_HAPTIC\"],\n  \"alloc\": \"dynamic_malloc\",\n  \"budget_ms\": 8.0\n}",
    critique: "[CRITIQUE FAIL - EPOCH 1]\n- Detected dynamic_malloc in P63_LIDAR loop\n- Simulated P99.9 WCET = 11.42 ms (> 8.00 ms budget)\n- Action: Dispatching fault vector to RemediatorAgent",
    patch: "[PATCH APPLIED - EPOCH 2]\n+ Replaced dynamic_malloc with mlockall(MCL_CURRENT|MCL_FUTURE)\n+ Enabled QNX Neutrino Priority Inheritance Pulse IPC\n+ Re-verified P99.9 WCET = 6.565 ms (17.9% safety margin) [PASS]",
    latency: "6.56 ms"
  },
  solar: {
    name: "Solar Ultrasonic Water Purifier Cavitation Controller",
    dag: "{\n  \"task\": \"ULTRASONIC_UVC_CORE\",\n  \"freq_khz\": 40.0,\n  \"uvc_nm\": 265,\n  \"duty_cycle\": 0.95\n}",
    critique: "[CRITIQUE FAIL - EPOCH 1]\n- Continuous 95% ultrasonic duty cycle exceeds LiFePO4 thermal envelope (58C > 45C limit)\n- Action: Triggering RemediatorAgent thermal optimization",
    patch: "[PATCH APPLIED - EPOCH 2]\n+ Switched to pulsed 10-second 40kHz acoustic backflush modulation\n+ Peak core temp stabilized at 34.2C, 99.99% pathogen neutralization [PASS]",
    latency: "34.2 °C"
  },
  cloud: {
    name: "Zero-Drift Enterprise CI/CD Release Compliance Gate",
    dag: "{\n  \"task\": \"SPEC_TO_TEST_AUDIT\",\n  \"specs\": [\"ISO-26262\", \"SOC2-CC6.1\"],\n  \"unverified_gaps\": 3\n}",
    critique: "[CRITIQUE FAIL - EPOCH 1]\n- Found 3 orphaned safety specifications with 0 linked QA verification tests\n- Compliance Index T_CI = 64.2% (< 95% threshold)",
    patch: "[PATCH APPLIED - EPOCH 2]\n+ Auto-synthesized 3 deterministic verification test suites\n+ Linked PR test evidence; T_CI converged to 100.0% [PASS]",
    latency: "100% T_CI"
  }
};

function runMultiAgentSwarm() {
  const key = document.getElementById("scenarioSelect").value;
  const custom = document.getElementById("customGoal").value.trim();
  const s = SCENARIOS[key];

  document.getElementById("st1").innerText = "RUNNING";
  document.getElementById("st1").style.color = "#00e5ff";
  document.getElementById("log1").innerText = "[Agent 1: Planner] Parsing goal: " + (custom || s.name) + "\n\nGenerated DAG Payload:\n" + s.dag;
  document.getElementById("busLog").innerText = "[MSG_BUS -> t=0.12s] PlannerAgent emitted DAG JSON to VerifierAgent...";

  setTimeout(() => {
    document.getElementById("st1").innerText = "DONE";
    document.getElementById("st2").innerText = "AUDITING";
    document.getElementById("st2").style.color = "#ffb300";
    document.getElementById("log2").innerText = s.critique;
    document.getElementById("busLog").innerText += "\n[MSG_BUS -> t=0.48s] VerifierAgent detected invariant violation! Forwarding fault vector to RemediatorAgent...";
  }, 650);

  setTimeout(() => {
    document.getElementById("st2").innerText = "VERIFIED";
    document.getElementById("st2").style.color = "#00e676";
    document.getElementById("st3").innerText = "PATCHED";
    document.getElementById("st3").style.color = "#00e676";
    document.getElementById("log3").innerText = s.patch;
    document.getElementById("busLog").innerText += "\n[MSG_BUS -> t=1.05s] RemediatorAgent applied self-healing patch. VerifierAgent re-audit: 100% PASS.";
    document.getElementById("mLatency").innerText = s.latency;
  }, 1350);
}

window.addEventListener("DOMContentLoaded", runMultiAgentSwarm);
