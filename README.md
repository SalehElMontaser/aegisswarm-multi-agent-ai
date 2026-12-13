# AegisSwarm AI: Autonomous Multi-Agent Engineering Verification & Self-Healing Orchestrator

**Live Interactive Web App Demo:** https://salehelmontaser.github.io/aegisswarm-multi-agent-ai/

Built for the **Zyrelyx Global AI Hackathon** by Saleh El-Montaser Bellah Saleh (Faculty of Engineering, Université Française d'Égypte - UFE).

## Overview & Multi-Agent Architecture
Single-prompt LLM wrappers frequently hallucinate invalid engineering parameters, unsafe timing bounds, or broken system configurations. **AegisSwarm AI** replaces brittle single-model prompting with a deterministic, closed-loop **3-Agent Autonomous Swarm** communicating over a typed JSON message bus:

1. **Agent 1: Architect & DAG Planner (`PlannerAgent`)** - Deconstructs high-level system engineering prompts into an executable Directed Acyclic Graph (DAG) of formal specifications, state constraints, and synthesis tasks.
2. **Agent 2: Formal Verifier & Adversarial Critic (`VerifierAgent`)** - Executes quantitative boundary checks, Worst-Case Execution Time (WCET) latency verification, and fault-injection stress tests against Agent 1's output. Emits structured failure vectors whenever a safety invariant is violated.
3. **Agent 3: Self-Healing Remediator (`RemediatorAgent`)** - Ingests the failure vector from Agent 2, autonomously patches the offending parameters or code blocks, and re-submits the state to Agent 2 until 100% formal verification passes.

## Repository Structure
* `index.html` - Interactive Multi-Agent Orchestration Web App & Live Simulation Sandbox (hosted via GitHub Pages).
* `src/agents/orchestrator.js` - Client-side Multi-Agent State Machine, JSON Message Bus, and Closed-Loop Critique-and-Repair Engine.
* `backend/agent_engine.py` - Python Multi-Agent Orchestration Engine with tool-calling and quantitative invariant verification.

## Mandatory AI Usage Disclosure (Zyrelyx Hackathon Compliance)
In full compliance with the Zyrelyx Global AI Hackathon AI Policy:
* **AI Tools Leveraged:** Google Gemini (via Google AI Studio) for multi-agent state-machine architecture design, CSS/HTML UI scaffolding, and Python/JavaScript orchestration boilerplate; Google Flow for system architecture diagrams and demo video visualization.
* **AI-Assisted vs. Human-Written Portions:**
  - *Human-Designed & Engineered:* The 3-Agent closed-loop verification architecture (Planner -> Adversarial Critic -> Self-Healing Remediator), the quantitative safety-invariant scoring formula, the engineering domain test cases (RTOS timing budgets, thermal/solar constraints, and API fault tolerance), and system integration.
  - *AI-Assisted:* Frontend UI CSS styling, sample JSON payload formatting, and standard boilerplate functions.
* **Validation & Modification Process:** All AI-assisted code was manually reviewed, refactored into modular files (`index.html`, `src/agents/orchestrator.js`, `backend/agent_engine.py`), and tested in the browser to verify deterministic multi-agent state transitions and loop termination.

## License
MIT License - Saleh El-Montaser Bellah Saleh (Université Française d'Égypte - UFE).
