---
layout: post
title: "Convergent Evolution in Agent Architecture: SAP North Star and llm-agent"
author: Oleksii Kyslytsia
description: "How independent engineering efforts and SAP's AI-native reference architecture converge on context engineering, governed execution, and organizational knowledge."
categories: [Architecture, Enterprise AI]
tags: [agentic-ai, SAP, MCP, RAG, open-source, harness-engineering]
image: /assets/images/articles/convergent-evolution-in-software-architecture/cover.png
print_edition: true
---

In software engineering, independent projects frequently converge on similar architectural solutions because they encounter similar constraints. In biology this phenomenon is called convergent evolution. Agentic AI offers a particularly interesting example: the same challenges of context, reliability, integration, cost and governance can lead to similar architectural conclusions even when the starting points and target audiences are different.

SAP's AI-native North Star Architecture and the independently developed open-source framework **llm-agent** illustrate this phenomenon. SAP describes a target architecture for the Autonomous Enterprise. llm-agent is working software that implements many corresponding architectural patterns and is available for integration today. The framework is not an implementation of SAP North Star, nor does it claim to reproduce its entire scope.

The distinction matters. A reference architecture articulates a direction; a framework provides executable components. Their convergence is evidence of shared engineering pressures, not necessarily common ancestry or identical implementations.

## 1. Different origins, parallel evolution

The ecosystem considered here consists of three projects:

- **llm-agent**: a general-purpose, consumer-agnostic framework for agent orchestration, context engineering and tool integration.
- **Cloud LLM Hub**: a customer-managed enterprise agent application built on that framework, with a focus on SAP development, support and organizational knowledge.
- **mcp-abap-adt**: an independently usable capability provider for SAP ABAP engineering through ADT.

Cloud LLM Hub was originally developed privately. In contrast, llm-agent has a public development history. The Hub's changelog and the framework's changelog document the following milestones.

| Date | Project / version | Documented milestone |
|---|---|---|
| 1 Dec 2025 | Cloud LLM Hub 1.0.0 | Corporate MCP integration, CAP, XSUAA and BTP |
| 24 Feb 2026 | llm-agent 1.0.0 | SmartAgent, multi-turn RAG, MCP orchestration and SmartServer |
| 2 Mar 2026 | llm-agent 2.4.0 | Advanced retrieval, metrics and production hardening |
| 20 Mar 2026 | Hub 2.1.0 | RAG-based tool selection and intent classification |
| 28–30 Mar 2026 | Hub 2.5–2.9 | Hybrid retrieval, reranking, parallel tool execution and separate RAG stores |
| 3 Apr 2026 | Hub 3.2.0 | Agent orchestration architecture roadmap |
| 12–17 Apr 2026 | Hub 4.0–5.2 | Knowledge management API and role-based tool filtering |
| 26–28 Apr 2026 | Hub 6.1–6.3 | Modular integration of llm-agent packages |
| [13 May 2026](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/foreword/stefan-nogly) | SAP North Star | Earliest dated sections of the AI-native reference architecture identified |
| [8 Jun 2026](https://news.sap.com/2026/06/sap-ai-native-north-star-architecture-technical-backbone-autonomous-enterprise/) | SAP News | Formal explanatory article |
| [23 Oct 2026](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture) | SAP North Star | Updated reference architecture |
| [4 Nov 2026](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/frequently-asked-questions) | SAP | FAQ incorporating customer and DSAG discussions |

The first documented stable version of llm-agent precedes the earliest identified North Star document by 78 days. These dates come from changelogs and SAP document metadata, not a complete audit of immutable release tags. The date of SAP's internal development is unknown. Accordingly, the argument is not priority or influence: it is independent, parallel development.

## 2. Comparing the architectural layers

SAP describes four principal layers. The independent ecosystem has comparable functional boundaries, although the mapping is not one-to-one.

<figure>
  <a href="/assets/images/articles/convergent-evolution-in-software-architecture/figure-1.png"><img src="/assets/images/articles/convergent-evolution-in-software-architecture/figure-1.png" width="1540" height="840" loading="lazy" alt="Five pairs of layers link Joule to clients, agents to llm-agent, foundation services to retrieval and model adapters, platform services to the Hub, and APIs to ABAP tools."></a>
  <figcaption>Figure 1. Functional correspondence, not an assertion of product equivalence.</figcaption>
</figure>

SAP's experience layer centers on Joule and intent-driven interaction. The independent ecosystem instead permits consumers to supply their own interface: an IDE assistant, an API client, a web application or another agent. The process and foundation responsibilities are distributed across llm-agent and its configurable providers, while Cloud LLM Hub supplies application-specific enterprise integration. ABAP capabilities are supplied by a separate tool library.

The architectural distinction is substantive: SAP describes an integrated enterprise ecosystem; the independent framework treats its consumer, providers and deployment environment as replaceable components.

## 3. Detailed architectural correspondence

The following matrix evaluates functional correspondence based on documented capabilities. It is a qualitative architectural comparison, not a certification, benchmark or claim of interoperability with every SAP service.

| SAP architectural principle | Independent implementation | Correspondence |
|---|---|---|
| Agent orchestration | SmartAgent, coordinators, pipelines | High |
| Multi-agent execution | Planner, executor, reviewer roles | High |
| Model independence | ILlm and provider adapters | High |
| Context engineering | RAG, reranking, context assembly | High |
| Dynamic tool discovery | Semantic MCP tool selection | High |
| Skills | Selection and reusable skill components | High |
| Deterministic execution | ADT handlers, batch and scripts | High |
| Enterprise knowledge | Three conceptual RAG knowledge domains | High |
| Governed access | XSUAA, roles and tool authorization | High |
| Observability | Usage analytics and tool journal | High |
| Hybrid deployment | BTP, local deployment and on-premise connectivity | High |
| Decision traces | Facts, feedback and checker verdicts | Partial |
| Agent memory | Session memory and RAG | Partial |
| Agent identity | User principal and role-based access | Partial |
| Agent-to-Agent | Delegation through MCP | Different mechanism |
| Knowledge Graph | Vector retrieval and ADT metadata | Partial |
| Business Data Cloud | Direct SAP sources and RAG | Different approach |
| Generative UI | External clients and web UI | Different approach |
| Agent lifecycle management | Configuration and deployment | Partial |

These similarities indicate common architectural concerns, not that all corresponding components have reached the same maturity or serve the same enterprise use cases.

## 4. llm-agent and harness engineering

A central idea in North Star is harness engineering: the model is only one component of a controlled execution environment. Reliability also depends on context, available capabilities, state, policy, verification and observability.

The llm-agent framework addresses related concerns through SmartAgent, SmartAgentBuilder, IPipeline, ContextAssembler, ToolPolicyGuard, provider contracts such as ILlm, IRag and IEmbedder, configurable retrieval and independently composed execution stages. Its documentation describes linear, DAG, cyclic, planned, deep-stepper and controller pipelines.

<figure>
  <a href="/assets/images/articles/convergent-evolution-in-software-architecture/figure-2.png"><img src="/assets/images/articles/convergent-evolution-in-software-architecture/figure-2.png" width="1540" height="655" loading="lazy" alt="Two parallel flows compare SAP intent, assistant, agents, capabilities and outcome with a request passing through coordination, planning, execution, tools and review."></a>
  <figcaption>Figure 2. Representative orchestration patterns; actual pipelines vary by configuration.</figcaption>
</figure>

A particular design goal of llm-agent is **technology and consumer independence**. The framework does not mandate SAP BTP, SAP AI Core, a single LLM provider, a particular vector store, interface or orchestration pattern. Providers can be composed through contracts, including commercial and locally hosted models. Cloud LLM Hub is one consumer, not a prerequisite.

This enables organizations to adopt agent runtime components without committing to an entire vendor-specific ecosystem. A framework can support customer-managed agents while leaving infrastructure, policy and data ownership to the consumer.

## 5. From systems of record to organizational intelligence

SAP's North Star proposes a system of context that connects business data, semantics, process knowledge and decision history. Cloud LLM Hub approaches a related problem through engineering knowledge accumulation.

Its conceptual knowledge model consists of three domains:

| Knowledge domain | Purpose |
|---|---|
| Client / Domain RAG | Incidents, resolutions, constraints and customer-specific landscape knowledge |
| General SAP Engineering RAG | ABAP, RAP, best practices, anti-patterns and cross-project engineering experience |
| Pair Programming RAG | Decisions, accepted approaches and lessons from human-AI collaboration |

<figure>
  <a href="/assets/images/articles/convergent-evolution-in-software-architecture/figure-3.png"><img src="/assets/images/articles/convergent-evolution-in-software-architecture/figure-3.png" width="1372" height="628" loading="lazy" alt="A new task leads to human and AI collaboration, a validated outcome, captured knowledge and retrieval for a future task."></a>
  <figcaption>Figure 3. A conceptual knowledge flywheel; persistence and promotion require appropriate organizational controls.</figcaption>
</figure>

The goal is not merely to solve today's problem but to reduce the effort required to solve related problems tomorrow. The organization's accumulated experience becomes an asset independent of the particular language model. This is a design objective, not a claim that every conversation is automatically persisted or that every retrieved decision is correct.

SAP's proposed Knowledge Graph extends beyond similarity retrieval by representing explicit semantic relationships between business entities, processes and APIs. Vector RAG and graph-based retrieval are complementary, not interchangeable. For SAP engineering, a graph layer could connect ABAP objects, CDS views, RAP business objects, tables and services, and relate incidents to causes and resolutions. Vector retrieval answers which knowledge is relevant; a graph answers what is connected and how.

## 6. MCP and deterministic execution

A recurring mistake in agentic systems is to use a language model for work that conventional computation can perform reliably. SAP's FAQ explicitly distinguishes reasoning tasks from operations better handled by application logic and workflows.

The mcp-abap-adt capability layer follows this principle through practical mechanisms:

| Capability | Architectural value |
|---|---|
| Batch execution | Groups independent operations and reduces model round trips |
| Source Parts | Retrieves only relevant portions of source code |
| Unified diff | Transfers targeted changes instead of complete objects |
| Buffers | Reuses intermediate data |
| MCP resources | Supports selective retrieval of context |
| Script execution | Moves suitable deterministic processing outside the model's conversation |
| Semantic tool selection | Reduces tool-description context overhead |
| Embedded handlers | Avoids unnecessary transport overhead |

These mechanisms distinguish reasoning from execution. A model can determine what needs to be investigated or changed, while typed handlers and bounded execution mechanisms perform the relevant operations. Correctness still depends on validation, authorization, testing and suitable human oversight; deterministic execution alone cannot guarantee that the requested operation is appropriate.

## 7. Cloud LLM Hub and SAP Business AI Platform

| Dimension | SAP North Star direction | Cloud LLM Hub |
|---|---|---|
| Primary purpose | Autonomous Enterprise | Intelligent SAP Engineering |
| Audience | Business users across the enterprise | Developers, consultants and support engineers |
| Runtime | SAP-managed and customer-managed | Customer-managed |
| Orchestration | Joule assistants and agents | llm-agent |
| Models | Generative AI Hub | SAP AI Core or other providers |
| Context | Business Data Cloud and Knowledge Graph | RAG and SAP repository context |
| Integration | MCP, A2A and business APIs | MCP, ADT and external tools |
| Governance | SAP governance and agent identity | XSUAA, CAP roles and SAP authorization |
| Interface | Joule | Compatible clients and web UI |

Cloud LLM Hub does not duplicate ABAP tool logic. It integrates mcp-abap-adt through two documented runtime paths: raw MCP exposure and agent execution through embedded handlers.

<figure>
  <a href="/assets/images/articles/convergent-evolution-in-software-architecture/figure-4.png"><img src="/assets/images/articles/convergent-evolution-in-software-architecture/figure-4.png" width="1540" height="585" loading="lazy" alt="A client enters the Hub through raw MCP or SmartAgent. Both can use ABAP handlers. SmartAgent also uses models and retrieval."></a>
  <figcaption>Figure 4. Hub runtime paths.</figcaption>
</figure>

Consumers can choose whether to use the complete agent runtime or only the capability layer. The framework itself is reusable outside SAP, while the Hub specializes it for a particular enterprise context.

## 8. Potential advantages of the independent architecture

- **Interface independence:** Claude Code, Cline, other agents and custom applications can consume the runtime without depending on Joule.
- **Model choice:** SAP AI Core, commercial APIs and local-model providers can be selected according to organizational requirements.
- **Engineering specialization:** ABAP repository navigation, dependencies, source code, DDIC and RAP are addressed directly by the specialized capability layer.
- **Existing landscapes:** ECC, S/4HANA on-premise and ABAP Cloud can be integrated without requiring migration to a new enterprise business platform, subject to system compatibility and authorization.
- **Modularity:** the framework, enterprise application and capability provider can evolve independently.

These are potential architectural advantages, not evidence that the ecosystem outperforms all SAP products. SAP North Star addresses a considerably broader scope.

## 9. Areas for further development

The natural next step is not to reproduce the whole North Star architecture but to improve the components relevant to engineering use cases.

| Priority | Direction | Principal project |
|---|---|---|
| P1 | Structured decision traces | Cloud LLM Hub |
| P1 | Governed knowledge promotion across sessions | Cloud LLM Hub |
| P1 | A2A adapter | llm-agent / Hub |
| P1 | Engineering knowledge graph | Cloud LLM Hub |
| P2 | Agent identity and delegated permissions | Hub |
| P2 | Agent evaluation framework | llm-agent |
| P2 | Agent registry and lifecycle management | Hub |

### Decision traces

A useful decision record should identify the problem, supporting evidence, alternatives, rationale, verification results, human approval where needed, and the conditions under which a solution can be reused. Existing facts, feedback, checker verdicts and tool journals are useful foundations, but they are not yet equivalent to a comprehensive decision-history model.

### Agent interoperation

A2A is a potential complement to MCP, rather than a replacement. It could enable a specialized engineering agent to receive delegated tasks from other agents without requiring those consumers to understand ABAP-specific operations.

<figure>
  <a href="/assets/images/articles/convergent-evolution-in-software-architecture/figure-5.png"><img src="/assets/images/articles/convergent-evolution-in-software-architecture/figure-5.png" width="1540" height="507" loading="lazy" alt="Proposed delegation from external agents and access from IDE clients reach Cloud LLM Hub. Its llm-agent runtime uses ABAP capabilities and enterprise knowledge."></a>
  <figcaption>Figure 5. Proposed integration direction; A2A interoperability is not claimed as an existing Hub feature.</figcaption>
</figure>

## 10. Openness, governance and strategic uncertainty

Open protocols do not necessarily imply unrestricted access to every underlying service. SAP's November FAQ indicates that direct access to the SAP Knowledge Graph for external agents remains under discussion; an initially described direction is indirect access through SAP-side agents and A2A.

There are therefore outstanding questions about direct context access, commercial terms for APIs and agent services, and the practical degree of independence available to customer-managed agents. MCP support also does not automatically establish permission to use every ADT endpoint or other SAP API.

Enterprise security remains a responsibility shared by the runtime, application and underlying systems. Identity propagation, role enforcement, privacy boundaries, appropriate persistence and human oversight cannot simply be delegated to a language model.

## 11. Positioning and future research

The projects address distinct architectural responsibilities:

| Project | Positioning |
|---|---|
| llm-agent | Model- and consumer-agnostic agent orchestration and execution framework |
| Cloud LLM Hub | Enterprise agent application for SAP engineering, organizational knowledge and governed execution |
| mcp-abap-adt | SAP ABAP engineering capability provider for AI agents and AI-assisted development |

This distinction avoids positioning the entire ecosystem as a replacement for Joule. It is an independent approach to implementing agentic architecture in practical engineering contexts.

Further articles could examine why enterprise AI needs more than MCP, how knowledge evolves beyond systems of record, AI pair programming, deterministic execution, technology independence, organizational intelligence and open-source approaches to the SAP North Star direction.

## Conclusion

The convergence between SAP's reference architecture and independent agent development suggests that several principles are becoming fundamental to enterprise AI:

- The value of an agent is not determined by its model alone.
- Orchestration and context engineering are architectural responsibilities.
- Accumulated knowledge should be reusable and governed.
- Reasoning and deterministic execution should be distinguished.
- Access to enterprise systems must be controlled independently of the model.
- Human-AI collaboration can contribute to organizational learning.

SAP North Star articulates these ideas at enterprise scale. llm-agent demonstrates how several of them can be implemented in a reusable, independent framework available today. Cloud LLM Hub applies the framework to SAP engineering, while mcp-abap-adt supplies the corresponding specialized capabilities.

The important lesson is not who arrived first. It is that the same architectural principles emerged from different starting points, and that their practical application need not be tied to a single model, vendor, cloud or product ecosystem.

## References

- [SAP AI-native North Star Reference Architecture](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture)
- [SAP North Star — Vision](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/vision)
- [SAP North Star — FAQ](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/frequently-asked-questions)
- [SAP North Star — early dated closing note](https://architecture.learning.sap.com/docs/ai-native-north-star-architecture/closing-note)
- [SAP News — Technical Backbone of the Autonomous Enterprise](https://news.sap.com/2026/06/sap-ai-native-north-star-architecture-technical-backbone-autonomous-enterprise/)
- [llm-agent — repository and documentation](https://github.com/fr0ster/llm-agent)
- [llm-agent — CHANGELOG](https://github.com/fr0ster/llm-agent/blob/29bca8e1f748fb5924f303a837c018f74d571677/CHANGELOG.md)
- [llm-agent — architecture](https://github.com/fr0ster/llm-agent/blob/main/docs/ARCHITECTURE.md)
- [llm-agent — pipelines](https://github.com/fr0ster/llm-agent/blob/main/docs/PIPELINES.md)
- [Cloud LLM Hub — architecture](https://github.com/fr0ster/cloud-llm-hub/blob/main/docs/architecture/ARCHITECTURE.md)
- [Cloud LLM Hub — CHANGELOG](https://github.com/fr0ster/cloud-llm-hub/blob/27cee60a4103cc542914a04e934c6e43a43b786e/CHANGELOG.md)
- [Cloud LLM Hub — Core Knowledge Model](https://github.com/fr0ster/cloud-llm-hub#core-knowledge-model-3-rag-bases)
- [mcp-abap-adt — documentation](https://github.com/fr0ster/mcp-abap-adt/blob/main/docs/README.md)
