# Provenance and review record

Review date: **9 December 2026**. This is a public-source survey, not a live index or a replication study.

## Starting catalogue and reconciliation

The starting catalogue was *Quantum Index · Agent research atlas*, dated 22 November 2026, with 39 entries across device design, control, error correction, compilation and quantum applications. Its research pointers were rechecked against primary sources. The seed artifact has no established author byline; researcher attribution is preserved through the cited papers and official project sources. Original prose and figures from research publications are not reproduced.

All 39 starting entries are accounted for in [data/review.json](data/review.json). Three bundled entries were split: AlphaQubit versus reinforcement-learning control; Qiskit Code Assistant versus MCP infrastructure; and QCircuitBench versus the evaluator audit. They produce 42 seed-origin records. The expanded search adds 31 records, giving 73 total. Counts are catalogue records, not independent laboratories, repositories or scientific discoveries.

## Search and inclusion

The review combined direct opening of the original source links with targeted web searches for language-model agents, scientific workflows, specialist generative methods, reinforcement learning and evaluation resources. Searches spanned the ten subject labels of Lean Physics Atlas. We followed relevant source versions, publisher corrections, withdrawals and author-linked documentation. Search details are recorded below; this was not a preregistered or exhaustive systematic review.

A record needs a publicly inspectable primary source that describes a concrete method, implementation, workflow or evaluation. Primary sources include original papers and abstracts, proceedings, author project repositories, and official laboratory or vendor documentation. News reporting and third-party paper summaries are not the evidence basis. Selected specialized ML systems are included as explicitly labeled comparators. Broad biology benchmarks and similarly named graphics-only systems were not added simply because they use the word physics.

## What was actually reviewed

59 records rely on primary abstracts; 9 consulted full papers or relevant full-text passages; 5 rely on official documentation. This field describes the material used to support the record. It does not mean that every source linked on a multi-source record received the same depth of review, or that every assertion in a full paper was audited. Public pages can change after this snapshot. Version-specific arXiv links are provided where established; unversioned pages and documentation remain mutable.

No system was installed or executed for the research survey. No experiment was independently reproduced; no benchmark was re-run; no training-data contamination analysis or proof-kernel/axiom audit was performed. The scientific outcomes are author-reported. Many newer sources are preprints and have not necessarily passed peer review. Checking source identity and scope does not validate every conclusion.

## Classification and interpretation

- **Agent study:** a paper or demonstration of a language-model workflow that chooses or revises actions with tools or feedback. It can include human-defined protocols and human review.
- **Generative model:** a model specialized to generate domain objects such as circuits or structures; this does not imply general tool use or independent research planning.
- **Non-LLM comparator:** relevant automation using reinforcement learning, other machine learning, active learning or optimization. These may be autonomous within a researcher-defined objective.
- **Benchmark:** tasks, environments, audits or scoring infrastructure, sometimes including an agent implementation.
- **Tool:** a library, interface or workflow capability. Tool availability is not evidence of an autonomous agent.

Kinds describe the main role; methods describe the computational approach. Thus a benchmark can use multiple LLM agents, and a tool can support formal verification without itself being a researcher.

Evidence labels describe the **reported setting**, not a quality ranking. Lab experiments can use live instruments or recorded device data; the card distinguishes these. Simulation claims depend on their model and approximations. Exact checks cover the declared algebraic or finite fault scope. Formal verification is conditional on the specification, logical assumptions and trusted checker. Computational benchmark scores depend on their test cases and evaluator. Documentation establishes advertised capabilities, not a scientific result. More than one evidence label may apply.

The ten subject labels intentionally align with Lean Physics Atlas. “Quantum mechanics & information” covers basic mechanics, devices, control and quantum information; it does not mean the distinct field of quantum foundations. “Gravity” includes cosmological inference and string-theory model searches. “Chemical physics” extends to molecular, materials and chemical-laboratory automation. Subject membership is an editorial indexing choice; it does not turn a cosmology calculation into a relativity proof. Multi-subject counts overlap.

## Material corrections

- Ax-Prover's cited preprint is [withdrawn in the official v5 record](https://arxiv.org/abs/2510.12787v5). Its performance claims are excluded. Lean-QuantumAlg remains as a separately sourced framework. Withdrawal is a source-status fact, not a new judgment on every earlier claim.
- VF-QCTRL is renamed [VibeFn-QCtrl in v2](https://arxiv.org/abs/2605.26021v2).
- [Structured concept evolution v2](https://arxiv.org/abs/2606.24808v2) includes circuit-level optimization; the earlier code-capacity-only account is out of date.
- [GPT-QE v2](https://arxiv.org/abs/2401.09253v2) is a specialist generative model and reports hardware work; its authors distinguish its approach from the variational quantum algorithm paradigm.
- [A-Lab's corrected publisher record](https://www.nature.com/articles/s41586-023-06734-w) qualifies earlier phase-identification and novelty claims. Obsolete success/novelty totals are not propagated.
- Qubrio's neutral-atom evaluations and QAgent's frequency-drift calibration tests are simulations. Berkeley Lab's cluster tool is infrastructure; SQuADDS database measurements do not establish an autonomous LLM fabrication loop.
- Randomized circuit tests, finite fault enumeration, certified distances and proof-assistant results are distinguished. A failed search for a short logical operator does not certify a distance lower bound.

## Coverage and limitations

| Subject | Records | LLM agent studies | Scope in this edition |
| --- | ---: | ---: | --- |
| General physics | 8 | 3 | Model exploration, physical-law recovery and research workflows. |
| Quantum mechanics & information | 14 | 10 | States, quantum devices, control, measurement and information. |
| Error correction | 10 | 5 | Code discovery, decoding and fault-tolerant circuits. |
| Quantum algorithms | 20 | 9 | Program synthesis, circuit compilation and complexity. |
| Many-body physics | 10 | 8 | Interacting systems, tensor networks and collective behavior. |
| Field theory | 3 | 1 | Particle models, amplitudes and field-theoretic computation. |
| Gravity | 3 | 1 | Cosmological inference and constrained string-theory model searches. |
| Fluid mechanics | 7 | 6 | Flow simulation, numerical checks and feedback control. |
| Chemical physics | 13 | 8 | Molecules, materials, electronic structure and laboratory automation. |
| Tools & benchmarks | 16 | 2 | Interfaces, evaluation tasks and supporting infrastructure. |

Quantum computing retains deeper coverage from the starting map. Field theory and gravity have fewer entries and include selected non-LLM comparators; their counts must not suggest equally deep LLM coverage. English-language, indexed, public and readily accessible sources are favored. Missing records do not demonstrate nonexistence. Paper versions, model access, prompts, budgets, noise assumptions and scoring protocols differ, so this atlas does not rank headline performance numbers.

## Search record

The following log records the bounded searches and source checks used for expansion and review. It is an audit trail of this targeted survey, not a reproducible census of every search-engine result.

### Search group 1

**Subjects:** General physics; Fluid mechanics; Tools & benchmarks

**Queries:** LLM agent computational fluid dynamics OpenFOAM agent paper; physics research agents autonomous discovery physics; physics agent benchmark PhysGym; SciCode scientist code generation benchmark; active flow control deep reinforcement learning Rabault

**Scope:** Primary abstracts and official conference pages checked. Selected physics-focused benchmarks and simulator agents; excluded similarly named graphics-only PhysAgent systems and broad biology benchmarks from this expansion.

**Date:** 2026-12-09

### Search group 2

**Date:** 2026-12-09

**Scope:** Seed device/control entries 0–13

**Method:** Opened every original primary paper or official documentation URL; checked titles, abstracts, current versions, and selected full-text result/discussion passages.

**Result:** All 14 resolved to identifiable primary sources. No seed entry remains unresolved. Numerical claims were omitted unless necessary; no code or laboratory workflow was executed.

### Search group 3

**Date:** 2026-12-09

**Query:** ChemCrow Augmenting large-language models with chemistry tools Nature Machine Intelligence

**Result:** Verified author arXiv abstract and publisher metadata; selected ChemCrow.

### Search group 4

**Date:** 2026-12-09

**Query:** Autonomous chemical research with large language models Coscientist Nature 2023

**Result:** Read publisher article and architecture/results passages; selected Coscientist.

### Search group 5

**Date:** 2026-12-09

**Query:** An autonomous laboratory for the accelerated synthesis of novel materials A-Lab Nature 2023

**Result:** Publisher article now titled 'inorganic materials'; read January 2026 correction and used corrected scope. Classified as non-LLM comparator.

### Search group 6

**Date:** 2026-12-09

**Query:** A mobile robotic chemist Nature 2020 Burger

**Result:** Verified publisher abstract; selected as Bayesian-search robotic comparator.

### Search group 7

**Date:** 2026-12-09

**Query:** MatterGen generative model inorganic materials design Nature 2025 paper

**Result:** Verified publisher abstract and author preprint; selected as generative comparator with one reported experimental validation.

### Search group 8

**Date:** 2026-12-09

**Scope:** Chemputation follow-up

**Method:** Opened arXiv:2410.06384 discovered in primary-source searches.

**Result:** Author abstract explicitly reports physical synthesis reproductions. Selected as literature-to-experiment agent workflow.

### Search group 9

**Date:** 2026-12-09

**Scope:** Access limits

**Result:** Some publisher URLs were initially unavailable through direct retrieval; accessible publisher pages were used. The MatterGen record uses its publisher article. This was a bounded, purposive review, not an exhaustive search or independent reproduction.

### Search group 10

**Scope:** Seed indices 14–28 inclusive

**Method:** Opened every seed paper or official documentation source. Checked current version metadata and, where needed, full-paper methods for formal-certification and hardware claims. Findings are author-reported, not independently reproduced.

**Date:** 2026-12-09

### Search group 11

**Scope:** Version-sensitive QEC claims

Sources: [Primary source](https://arxiv.org/abs/2606.24808v2); [Primary source](https://arxiv.org/html/2611.03329v1); [Primary source](https://arxiv.org/html/2611.18504v2)

**Finding:** Structured concept evolution v2 includes circuit-level optimization. Lean mapping is a modeled-Hamiltonian certificate. Fault-tolerance checks are restricted to declared fault order.

### Search group 12

**Scope:** Hardware versus simulation

Sources: [Primary source](https://arxiv.org/html/2611.02269v1); [Primary source](https://arxiv.org/html/2508.20134v2); [Primary source](https://research.google/pubs/reinforcement-learning-control-of-quantum-error-correction/); [Primary source](https://www.nature.com/articles/s41586-024-08148-8)

**Finding:** Qubrio and QAgent use simulations for the relevant hardware claims; AlphaQubit uses recorded processor data; the separate RL QEC controller reports an experimental Willow feedback result.

### Search group 13

**Scope:** Infrastructure and benchmark classification

Sources: [Primary source](https://unitary.foundation/posts/2026_qec_challenge/); [Primary source](https://quantum.cloud.ibm.com/docs/en/guides/qiskit-mcp-servers); [Primary source](https://opensource.googleblog.com/2026/10/announcing-verifiable-quantum-circuit-compilation-competition-on-kaggle.html)

**Finding:** Distinguish callable tools and public evaluators from agents. The challenge’s search-based distance checks and kickmix randomized tests have different evidence strength from exact or formal proofs.

### Search group 14

**Scope:** Published status and bounded expansion

**Queries:** AlphaTensor Quantum circuit optimization published Nature 2025 Ruiz 2402.14396; AlphaQubit 2 scalable real time neural decoder; QBugLM OpenQASM agent benchmark; Optimizing Quantum Error Correction Codes with Reinforcement Learning Nautrup

Sources: [Primary source](https://www.nature.com/articles/s42256-025-01001-1); [Primary source](https://arxiv.org/abs/2512.07737v2); [Primary source](https://arxiv.org/abs/2606.07314v1); [Primary source](https://quantum-journal.org/papers/q-2019-12-16-215/)

**Finding:** Verified AlphaTensor-Quantum version of record and added three directly relevant comparators/benchmarks. QBugLM arXiv metadata identifies IEEE QSW 2026 publication.

### Search group 15

**Scope:** Access and survey limits

**Finding:** Some Nature and PMC direct opens were restricted; official publication pages and primary publisher-indexed abstracts supplied the bounded claims. Repository code was not executed. Omission of a repository link does not indicate absence of code. This slice is a targeted expansion, not exhaustive literature coverage.

### Search group 16

**Subject:** Seed verification

**Queries:** Directly opened every primary source for seed rows 29–38; checked latest version, abstract, authors and publication metadata.

**Outcome:** Ten seed rows reviewed; nine retained with corrected or clarified scope and one bundled row narrowed to Lean-QuantumAlg. Ax-Prover claims quarantined because its official record is withdrawn.

Sources: [Withdrawn Ax-Prover record](https://arxiv.org/abs/2510.12787v5)

**Checked:** 2026-12-09

### Search group 17

**Subject:** Many-body physics

**Queries:** site:arxiv.org large language model agent tensor network condensed matter autonomous physics; site:arxiv.org "agent" "condensed matter" simulation LLM

**Outcome:** Selected TNLean autoformalization, QuantumMatterExplorer and Boltzmann-machine cluster updates. The latter is explicitly a non-LLM historical comparator. The retained seed also includes numerical tensor-network agents. No claim of exhaustive coverage.

Sources: [Tensor-network autoformalization / TNLean](https://arxiv.org/abs/2607.07857v1); [QuantumMatterExplorer](https://arxiv.org/abs/2610.32001v1); [Boltzmann machines discover cluster updates](https://arxiv.org/abs/1702.08586v1)

**Checked:** 2026-12-09

### Search group 18

**Subject:** Field theory

**Queries:** site:arxiv.org LLM agent quantum field theory amplitudes; site:arxiv.org "agent" "scattering amplitudes"; site:arxiv.org "language model" "scattering amplitudes"; site:arxiv.org "reinforcement learning" "conformal bootstrap"

**Outcome:** Selected LaMET-Agent plus explicitly non-LLM conformal-bootstrap and lattice-sampling comparators. Related bootstrap short and long papers were grouped as one study. This bounded search did not establish an additional qualifying LLM-agent scattering-amplitude study; absence from the catalogue is not evidence of nonexistence.

Sources: [LaMET-Agent](https://arxiv.org/abs/2609.32225v1); [Conformal bootstrap with reinforcement learning](https://arxiv.org/abs/2108.09330v3); [Generative Monte Carlo for lattice fields](https://arxiv.org/abs/1904.12072v3)

**Checked:** 2026-12-09

### Search group 19

**Subject:** Gravity

**Queries:** site:arxiv.org autonomous agent cosmology general relativity gravitational waves; site:arxiv.org "agent" "cosmology" "language"; site:arxiv.org "agent" "gravitational" "language model"; site:arxiv.org reinforcement learning string vacua gravity; site:arxiv.org "reinforcement learning" "string" "vacua"

**Outcome:** Selected cosmological data analysis with cmbagent and two theoretical string-vacuum search comparators. No qualifying autonomous general-relativity theorem-proving or gravitational-wave agent study was established in this bounded search. Generic automatic code generation and numerical-relativity solvers were not counted as agent studies.

Sources: [cmbagent](https://arxiv.org/abs/2507.07257v2); [Branes with Brains](https://arxiv.org/abs/1903.11616v1); [Generative sampling of string vacua](https://arxiv.org/abs/2509.16029v2)

**Checked:** 2026-12-09

### Search group 20

**Subject:** Publication metadata

**Queries:** site.iopscience.iop.org "Sampling String Vacua Using Generative Models"; site.link.springer.com "Branes with Brains"; site.journals.aps.org "Conformal Bootstrap with Reinforcement Learning"

**Outcome:** Publication labels use checked arXiv journal references or journal DOI links and publisher records. cmbagent is labeled workshop contribution from its arXiv acceptance note. Preprint labels mean the checked record did not establish journal publication; they are not exhaustive publication-status audits.

Sources: [Conformal-bootstrap publisher record](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.105.025018); [String-vacua publisher issue](https://iopscience.iop.org/issue/2632-2153/7/1)

**Checked:** 2026-12-09

## Original-entry audit

- **SQuADDS — corrected:** Classified the agent interface as infrastructure; separated database experimental validation from an unestablished autonomous fabrication loop. [SQuADDS release notes](https://lfl-lab.github.io/SQuADDS/source/release_notes.html); [arXiv 2312.13483](https://arxiv.org/abs/2312.13483)
- **PhIDO — kept:** Primary abstract confirms multi-agent photonic layout generation and computational mask evaluation; removed unneeded success-rate figures. [arXiv 2508.14123](https://arxiv.org/abs/2508.14123)
- **Photonic experiment meta-design — corrected:** Classified as a specialized generative transformer and added the documented extrapolation failures; optical setups are computational designs. [Journal article](https://www.nature.com/articles/s42256-025-01153-0)
- **HERA — kept:** Primary abstract confirms cryogenic measurement, a blinded two-device comparison, and reliance on curated laboratory knowledge. [arXiv 2610.39074](https://arxiv.org/abs/2610.39074)
- **QUANTA — kept:** Primary abstract confirms PPMS-based materials measurements, specialized agents, and a deterministic control layer. [arXiv 2610.38850](https://arxiv.org/abs/2610.38850)
- **QIS cluster tool — corrected:** Retained as documented fabrication infrastructure; no LLM-led experimental study is established by the lab account. [Berkeley Lab](https://newscenter.lbl.gov/2026/02/11/a-robot-pizza-chef-serving-up-better-quantum-computers/)
- **k-agents — kept:** Published full text supports physical gate calibration and three-qubit GHZ preparation/tomography under human instructions. [Published paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12546452/)
- **Vibe Calibration — kept:** Primary abstract confirms hardware bring-up; retained the unequal-coverage limitation of the headline timing comparison and omitted detailed fit metrics not rechecked here. [arXiv 2606.22376](https://arxiv.org/abs/2606.22376)
- **LLM-assisted qubit experiments — kept:** Primary abstract supports resonator characterization and reproduction of a QND protocol with generated tools. [arXiv 2603.08801](https://arxiv.org/abs/2603.08801)
- **Native ARTIQ control — kept:** Primary abstract confirms native ARTIQ code, physical calcium-platform deployment, guided stabilization, and interface-only ytterbium portability. [arXiv 2606.27231](https://arxiv.org/abs/2606.27231)
- **VF-QCTRL — corrected:** Latest arXiv v2 renames the framework VibeFn-QCtrl; retained numerical evidence and omitted the seed's task count. [arXiv 2605.26021](https://arxiv.org/abs/2605.26021)
- **QORA — kept:** Primary abstract supports physical spin-1 ensemble coherence improvement and subsequent human interpretation; removed specific measurements not rechecked in full text. [arXiv 2611.21765](https://arxiv.org/abs/2611.21765)
- **Autonomous NV sensing — kept:** Primary abstract confirms physical NV measurements and tentative carbon-13 interpretation; distinguishes offline tests. [arXiv 2607.25145](https://arxiv.org/abs/2607.25145)
- **Autonomous spin-qubit tuning — kept:** Published abstract confirms physical Ge/Si nanowire tuning with deep learning, computer vision and Bayesian optimization, not an LLM. [arXiv 2402.03931](https://arxiv.org/abs/2402.03931); [Journal article](https://www.nature.com/articles/s41928-025-01562-4)
- **Bivariate bicycle code discovery — kept:** Primary abstract supports the workflow. Distance certification is explicitly distinguished from upper bounds; numeric performance claims are omitted for concision. [arXiv 2606.02418](https://arxiv.org/abs/2606.02418)
- **Structured concept evolution — corrected:** The latest v2 (4 November 2026) adds circuit-level logical-error optimization and exact certification of leading distances; code-capacity-only labeling is outdated. [arXiv 2606.24808](https://arxiv.org/abs/2606.24808)
- **OmniQEC — kept:** Primary abstract supports the two-level search. Evidence is simulation; cross-code comparisons require noise, decoder, connectivity and full qubit-budget context. [arXiv 2607.25865](https://arxiv.org/abs/2607.25865)
- **Fault-tolerant circuit discovery — kept:** Full-paper verification confirms program evolution and exhaustive checks within a specified fault model. The illustrative single-fault count is not generalized. [arXiv 2611.18504](https://arxiv.org/abs/2611.18504)
- **Mapping topological codes to hardware — corrected:** Title and limits explicitly identify a hardware model. Lean verifies a contract about the effective Hamiltonian; this is not a physical device demonstration. [arXiv 2611.03329](https://arxiv.org/abs/2611.03329)
- **qLDPC Challenge — corrected:** Use the official announcement’s QEC Challenge title and classify as benchmark infrastructure. Distance-refutation searches are not lower-bound certificates. [Unitary Foundation](https://unitary.foundation/posts/2026_qec_challenge/); [Code and documentation](https://github.com/unitaryfoundation/qldpc-challenge)
- **AlphaQubit and RL control — corrected:** Split neural decoding of recorded processor data from a separate reinforcement-learning feedback-control experiment. Both are specialized non-LLM systems. [Published paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC11602728/); [Google Research](https://research.google/pubs/reinforcement-learning-control-of-quantum-error-correction/)
- **Qubrio — corrected:** Full-paper methods explicitly evaluate runtime and fidelity with a neutral-atom hardware simulator, not measured quantum-hardware execution. [arXiv 2611.02269](https://arxiv.org/abs/2611.02269); [Code and documentation](https://github.com/crosaa/Qubrio)
- **Automated circuit optimization — kept:** Primary abstract supports frozen problem-specific verifiers and the three optimization tasks. Exactness is limited to the specified verifier. [arXiv 2610.31352](https://arxiv.org/abs/2610.31352)
- **Resource-efficient quantum circuits — kept:** Primary abstract supports evolutionary circuit search and separate task evaluation. Resource counts are not equated with experimental speedups. [arXiv 2610.22367](https://arxiv.org/abs/2610.22367)
- **Verifiable quantum circuit compilation — corrected:** Classify the official competition and kickmix testing interface as benchmark infrastructure. Randomized acceptance is not formal equivalence proof. [Google competition description](https://opensource.googleblog.com/2026/10/announcing-verifiable-quantum-circuit-compilation-competition-on-kaggle.html); [Code and documentation](https://github.com/quantumlib/Qualtran)
- **Qiskit Code Assistant and MCP — corrected:** Split the specialized code model from the separately documented tool protocol servers. Neither by itself establishes autonomous scientific discovery. [IBM Research](https://research.ibm.com/publications/qiskit-code-assistant-training-llms-for-generating-quantum-computing-code); [IBM documentation](https://quantum.cloud.ibm.com/docs/en/guides/qiskit-mcp-servers)
- **QAgent — corrected:** Review the latest v2; full-paper methods describe simulated detuning for calibration. Add simulation evidence without inferring a hardware experiment. [arXiv 2508.20134](https://arxiv.org/abs/2508.20134)
- **QCircuitBench and evaluator audits — corrected:** Split a published benchmark from a separate preprint audit and new evaluator. Audit defects are scoped to examined suites and versions. [NeurIPS proceedings](https://proceedings.nips.cc/paper_files/paper/2025/hash/3e343c7fa87656d7e88e9a83cb2a5d10-Abstract-Datasets_and_Benchmarks_Track.html); [arXiv 2610.28678](https://arxiv.org/abs/2610.28678)
- **AlphaTensor-Quantum — corrected:** Replace preprint-only provenance with the 2025 Nature Machine Intelligence paper. Non-LLM RL; exact optimality checks apply only to some small instances. [arXiv 2402.14396](https://arxiv.org/abs/2402.14396)
- **Variational circuit design — corrected:** Kept the agent workflow and benchmark scope; used the broader LLM-agent classification because the primary abstract identifies seven components, not a verified agent count. [Primary paper (v1)](https://arxiv.org/abs/2606.13380v1)
- **GPT-QE — corrected:** Latest checked v2 calls GQE outside the variational quantum algorithm paradigm and reports real quantum hardware. Reclassified as a specialized generative model and included hardware evidence. [Primary paper (v2)](https://arxiv.org/abs/2401.09253v2)
- **SQD-Agent — corrected:** Kept the primary abstract-supported chemistry workflow and hardware claim. Removed unverified backend, molecule/basis and circuit details from the seed. [Primary paper (v2)](https://arxiv.org/abs/2609.39302v2)
- **Protocol-guided quantum programs — kept:** Primary abstract supports matched protocol-guided experiments and IBM QPU deployment. Retained the distinction between successful execution and scientifically useful kernels. [Primary paper (v1)](https://arxiv.org/abs/2609.20258v1)
- **LLM-QUBO — corrected:** Classified as an LLM-based formulation tool rather than open-ended scientific agency; the primary paper validates with classical solvers, not quantum acceleration. [Primary paper (v1)](https://arxiv.org/abs/2509.00099v1)
- **Formally verified quantum programs — corrected:** Reviewed latest v3 rather than seed v2; omitted version-dependent speedup and gate-count details. Proof and resource claims are attributed to authors, without an independent kernel audit. [Primary paper (v3)](https://arxiv.org/abs/2611.09822v3)
- **Lean-QuantumAlg and Ax-Prover — corrected:** Retained Lean-QuantumAlg as a separate framework. Quarantined Ax-Prover performance claims: the official arXiv v5 record is withdrawn by arXiv Admin and has no current PDF. Withdrawal is not an independent judgment of every earlier claim. [Primary paper (v2)](https://arxiv.org/abs/2610.30216v2); [Ax-Prover withdrawn record](https://arxiv.org/abs/2510.12787v5)
- **Aaronson–Ambainis conjecture — corrected:** Primary proof and independent exposition support the AI-assisted account. Lean claims remain author-reported; clarified query-model and most-input qualifications, and the non-public discovery model. [Primary paper (v1)](https://arxiv.org/abs/2611.09773v1); [Independent exposition and account of AI assistance](https://arxiv.org/abs/2611.11626v1)
- **Quantum agents for algorithmic discovery — kept:** Primary abstract supports reinforcement-learning rediscovery. Explicitly categorized as a non-LLM comparator, not evidence of general language-agent discovery. [Primary paper (v1)](https://arxiv.org/abs/2510.08159v1)
- **Autonomous tensor-network simulation — kept:** Primary abstract supports documentation-assisted multi-agent tensor-network simulation. Clarified classical numerical evidence and avoided presenting benchmark success as a universal rate. [Primary paper (v1)](https://arxiv.org/abs/2601.10194v1)

## Update procedure

1. Re-open the primary source, check its current version, corrections and withdrawal status, and record the new review date and depth.
2. Revise the summary, evidence labels, publication status and limitations together. Keep version-pinned links when practical.
3. Retain audit history for renamed, split or excluded records. Do not silently convert documentation or a simulation into experimental evidence.
4. Update the JSON files, regenerate `index.html`, and check search, combined filters, empty states, source details and mobile layout.
5. Publish only the source/data/site allowlist. Raw research scratch files and local journals are ignored.

## Bibliography

This index preserves the authors/groups and primary URLs supporting each catalogue record. The linked source provides its full author list and formal citation details. Review date for all entries is 9 December 2026.

1. **PhIDO** — Ankita Sharma and collaborators. Preprint. [AI Agents for Photonic Integrated Circuit Design Automation](https://arxiv.org/abs/2508.14123).
2. **PhysAgent — physics data analysis** — X.-Q. Han et al.. Accepted manuscript. [PhysAgent — physics data analysis — primary source](https://cpb.iphy.ac.cn/article/doi/10.1088/1674-1056/aeb900).
3. **SciExplorer** — M. Nägele and F. Marquardt. Published paper. [SciExplorer — primary source](https://arxiv.org/abs/2509.24978); [Reviewed version v6](https://arxiv.org/abs/2509.24978v6).
4. **AI Feynman** — S.-M. Udrescu and M. Tegmark. Published paper. [AI Feynman — primary source](https://arxiv.org/abs/1905.11481); [Reviewed version v2](https://arxiv.org/abs/1905.11481v2).
5. **FrontierPhysics** — B. You et al.. Preprint. [FrontierPhysics — primary source](https://arxiv.org/abs/2611.06910); [Reviewed version v1](https://arxiv.org/abs/2611.06910v1).
6. **PhysClosureBench** — Y. Mao et al.. Preprint. [PhysClosureBench — primary source](https://arxiv.org/abs/2610.21767); [Reviewed version v1](https://arxiv.org/abs/2610.21767v1).
7. **PhysGym** — Y. Chen, P. Piękos, M. Ostaszewski, F. Laakom and J. Schmidhuber. Published paper. [PhysGym — primary source](https://proceedings.neurips.cc/paper_files/paper/2025/hash/42abcf9dffa48ca44fea1c497539a914-Abstract-Datasets_and_Benchmarks_Track.html).
8. **SciCode** — M. Tian et al.. Published paper. [SciCode — primary source](https://arxiv.org/abs/2407.13168); [Reviewed version v1](https://arxiv.org/abs/2407.13168v1).
9. **Agentic mapping of topological codes to hardware models** — Arpit Arora, Adam Holmes, Krysta M. Svore and Taylor L. Patti. Preprint. [Full paper, arXiv v1](https://arxiv.org/html/2611.03329v1).
10. **Autonomous NV sensing** — Takuya Isogawa and collaborators. Preprint. [Agentic AI for Scientific Reasoning in Autonomous Quantum Sensing Experiments](https://arxiv.org/abs/2607.25145).
11. **HERA** — Zachary W. Gomez and collaborators. Preprint. [HERA: Assessing an Autonomous Agent for Quantum Device Measurement](https://arxiv.org/abs/2610.39074).
12. **k-agents** — Shuxiang Cao, Zijian Zhang, and collaborators. Published paper. [Automating quantum computing laboratory experiments with an agent-based AI framework](https://pmc.ncbi.nlm.nih.gov/articles/PMC12546452/).
13. **LLM-assisted superconducting-qubit experiments** — Shiheng Li and collaborators. Preprint. [Large Language Model-Assisted Superconducting Qubit Experiments](https://arxiv.org/abs/2603.08801).
14. **LLM-written native ARTIQ control** — Duanyang Wang and collaborators. Preprint. [A hardware-safety-gated system for LLM-written native ARTIQ control code on a trapped-ion platform](https://arxiv.org/abs/2606.27231).
15. **QORA** — Jiahao Yan and collaborators. Preprint. [AI Scientist Discovered Robust Quantum Control](https://arxiv.org/abs/2611.21765).
16. **Tensor-network autoformalization / TNLean** — Sirui Lu, Erickson Tjoa & J. Ignacio Cirac. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2607.07857v1).
17. **Vibe Calibration** — Huikai Xu and collaborators. Preprint. [Vibe Calibration: Autonomous Bring-up of a 112-Qubit Superconducting Quantum Processor by a Skill-Orchestrating Language Agent](https://arxiv.org/abs/2606.22376).
18. **VibeFn-QCtrl** — Yusheng Zhao and collaborators. Preprint. [Designing Quantum Control Protocols via Vibe-Function Reasoning with Large Language Models, v2](https://arxiv.org/abs/2605.26021v2).
19. **Quantum experiment meta-design** — Sören Arlt and collaborators. Published paper. [Meta-designing quantum experiments with language models](https://www.nature.com/articles/s42256-025-01153-0).
20. **Autonomous spin-qubit tuning** — Jonas Schuff and collaborators. Published paper. [Fully autonomous tuning of a spin qubit, published article](https://www.nature.com/articles/s41928-025-01562-4); [Author preprint](https://arxiv.org/abs/2402.03931).
21. **Berkeley Lab QIS cluster tool** — Lawrence Berkeley National Laboratory / Molecular Foundry. Official documentation. [Berkeley Lab: A ‘Robot Pizza Chef’ Serving Up Better Quantum Computers](https://newscenter.lbl.gov/2026/02/11/a-robot-pizza-chef-serving-up-better-quantum-computers/).
22. **SQuADDS** — Sadman Shanto and collaborators; Levenson-Falk Laboratory. Official documentation. [Official release notes and MCP interface](https://lfl-lab.github.io/SQuADDS/source/release_notes.html); [SQuADDS: A validated design database and simulation workflow for superconducting qubit design](https://arxiv.org/abs/2312.13483).
23. **Agentic discovery of fault-tolerant quantum circuits** — Aritra Lahiri and Florian Marquardt. Preprint. [Full paper, arXiv v2](https://arxiv.org/html/2611.18504v2).
24. **LLM-guided bivariate bicycle code discovery** — Juan Cruz-Benito, Andrew W. Cross, David Kremer and Ismael Faro. Preprint. [Paper, arXiv v1](https://arxiv.org/abs/2606.02418v1).
25. **OmniQEC** — Ge Yan and collaborators. Preprint. [Paper, arXiv v1](https://arxiv.org/abs/2607.25865v1).
26. **Structured concept evolution of quantum LDPC codes** — Zidu Liu and Florian Marquardt. Preprint. [Revised paper, arXiv v2](https://arxiv.org/abs/2606.24808v2).
27. **AlphaQubit** — Johannes Bausch and collaborators; Google DeepMind and Google Quantum AI. Published paper. [Nature paper, 2024](https://www.nature.com/articles/s41586-024-08148-8); [Official research account](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/alphaqubit-quantum-error-correction/).
28. **AlphaQubit 2** — Andrew W. Senior and collaborators. Preprint. [Revised paper, arXiv v2](https://arxiv.org/abs/2512.07737v2).
29. **Reinforcement learning control of quantum error correction** — Cameron Maxfield and collaborators; Google Quantum AI. Published paper. [Official publication and abstract](https://research.google/pubs/reinforcement-learning-control-of-quantum-error-correction/); [Nature paper, 2026](https://www.nature.com/articles/s41586-026-10759-2).
30. **Reinforcement learning optimization of surface codes** — Hendrik Poulsen Nautrup, Nicolas Delfosse, Vedran Dunjko, Hans J. Briegel and Nicolai Friis. Published paper. [Quantum journal paper, 2019](https://quantum-journal.org/papers/q-2019-12-16-215/); [Primary preprint](https://arxiv.org/abs/1812.08451).
31. **QEC Challenge** — Unitary Foundation; announcement by Farrokh Labib. Official documentation. [Official challenge announcement](https://unitary.foundation/posts/2026_qec_challenge/).
32. **AI-assisted Aaronson–Ambainis proof** — David Turturean / PSI; exposition by Guy Blanc et al.. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2611.09773v1); [Independent exposition and account of AI assistance](https://arxiv.org/abs/2611.11626v1).
33. **Automating quantum circuit optimization with AI agents** — Marcos Crichigno and Steve Flammia. Preprint. [Paper, arXiv v1](https://arxiv.org/abs/2610.31352v1).
34. **Formally verified quantum program discovery** — Sergey Shirobokov et al.. Preprint. [Primary paper (v3)](https://arxiv.org/abs/2611.09822v3).
35. **LLM discovery of resource-efficient quantum circuits** — Andi Gu, Alek H. Kemeny, Susanne F. Yelin and Mikhail D. Lukin. Preprint. [Paper, arXiv v1](https://arxiv.org/abs/2610.22367v1).
36. **Protocol-guided quantum program synthesis** — Ming-Kang Ho & Tai-Yue Li. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2609.20258v1).
37. **QAgent** — Zhenxiao Fu, Lei Jiang, Yilun Xu, Gang Huang and Fan Chen. Preprint. [Full paper, arXiv v2](https://arxiv.org/html/2508.20134v2).
38. **Qubrio** — Jixuan Ruan and collaborators. Preprint. [Full paper, arXiv v1](https://arxiv.org/html/2611.02269v1).
39. **SQD-Agent** — Kislaya Tiwari & Anupama Ray. Preprint. [Primary paper (v2)](https://arxiv.org/abs/2609.39302v2).
40. **Variational circuit design** — Kenya Sakka, Wataru Mizukami & Kosuke Mitarai. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2606.13380v1).
41. **GPT-QE / generative quantum eigensolver** — Kouhei Nakaji et al.. Preprint. [Primary paper (v2)](https://arxiv.org/abs/2401.09253v2).
42. **Qiskit Code Assistant** — Nicolas Dupuis and collaborators; IBM. Published paper. [IBM Research publication, LAD 2024](https://research.ibm.com/publications/qiskit-code-assistant-training-llms-for-generating-quantum-computing-code).
43. **AlphaTensor-Quantum** — Francisco J. R. Ruiz, Tuomas Laakkonen and collaborators; Google DeepMind, Quantinuum and University of Amsterdam. Published paper. [Nature Machine Intelligence paper, 2025](https://www.nature.com/articles/s42256-025-01001-1).
44. **Quantum agents for algorithmic discovery** — Iordanis Kerenidis & El-Amine Cherrat. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2510.08159v1).
45. **QBugLM** — An B. B. Pham, Hoa T. Nguyen and Muhammad Usman. Published paper. [Paper and IEEE QSW 2026 publication metadata](https://arxiv.org/abs/2606.07314v1); [Published paper DOI](https://doi.org/10.1109/QSW72780.2026.00028).
46. **QCircuitBench** — Rui Yang, Ziruo Wang, Yuntian Gu, Yitao Liang and Tongyang Li. Published paper. [NeurIPS 2025 proceedings](https://proceedings.nips.cc/paper_files/paper/2025/hash/3e343c7fa87656d7e88e9a83cb2a5d10-Abstract-Datasets_and_Benchmarks_Track.html).
47. **Quantum-code evaluator audit and QuantumBenchEval** — Ethan Seefried and collaborators. Preprint. [Paper, arXiv v1](https://arxiv.org/abs/2610.28678v1).
48. **Verifiable quantum circuit compilation competition** — Google Quantum AI; Tanuj Khattar and Ryan Babbush. Official documentation. [Official competition description](https://opensource.googleblog.com/2026/10/announcing-verifiable-quantum-circuit-compilation-competition-on-kaggle.html).
49. **Lean-QuantumAlg** — Lei Zhang, Mingrui Jing, Yusheng Zhao, Jiahong Liu & Xin Wang. Preprint. [Primary paper (v2)](https://arxiv.org/abs/2610.30216v2).
50. **LLM-QUBO** — Huixiang Zhang, Mahzabeen Emu & Salimur Choudhury. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2509.00099v1).
51. **Qiskit MCP Servers** — IBM Quantum and Qiskit contributors. Official documentation. [Official Qiskit documentation](https://quantum.cloud.ibm.com/docs/en/guides/qiskit-mcp-servers).
52. **Autonomous tensor-network simulation** — Weitang Li, Jiajun Ren, Lixue Cheng & Cunxi Gong. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2601.10194v1).
53. **QUANTA** — Eunbi Rha and collaborators. Preprint. [Autonomous Quantum Measurement with Agentic AI](https://arxiv.org/abs/2610.38850).
54. **QuantumMatterExplorer** — Jannes Nys, Andrew Jreissaty & Juan Carrasquilla. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2610.32001v1).
55. **Boltzmann machines discover cluster updates** — Lei Wang. Published paper. [Primary paper (v1)](https://arxiv.org/abs/1702.08586v1); [Physical Review E publication](https://doi.org/10.1103/PhysRevE.96.051301).
56. **LaMET-Agent** — Jinchen He, Xiangyu Jiang, Fei Yao & Dian-Jun Zhao. Preprint. [Primary paper (v1)](https://arxiv.org/abs/2609.32225v1).
57. **Conformal bootstrap with reinforcement learning** — Gergely Kántor, Vasilis Niarchos & Constantinos Papageorgakis. Published paper. [Primary paper (v3)](https://arxiv.org/abs/2108.09330v3); [Physical Review D publication](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.105.025018).
58. **Generative Monte Carlo for lattice fields** — M. S. Albergo, G. Kanwar & P. E. Shanahan. Published paper. [Primary paper (v3)](https://arxiv.org/abs/1904.12072v3); [Physical Review D publication](https://doi.org/10.1103/PhysRevD.100.034515).
59. **cmbagent** — Licong Xu et al.. Workshop contribution. [Primary paper (v2)](https://arxiv.org/abs/2507.07257v2); [Project linked by the authors](https://github.com/CMBAgents/cmbagent).
60. **Generative sampling of string vacua** — Moritz Walden & Magdalena Larfors. Published paper. [Primary paper (v2)](https://arxiv.org/abs/2509.16029v2); [Publisher issue containing the article](https://iopscience.iop.org/issue/2632-2153/7/1); [Paper: scope and numerical validation](https://arxiv.org/pdf/2509.16029v2#page=3).
61. **Branes with Brains** — James Halverson, Brent Nelson & Fabian Ruehle. Published paper. [Primary paper (v1)](https://arxiv.org/abs/1903.11616v1); [Journal of High Energy Physics publication](https://doi.org/10.1007/JHEP06(2019)003).
62. **CFD Forge** — A. S. Oza, R. F. Johnson and A. Barati Farimani. Preprint. [CFD Forge — primary source](https://arxiv.org/abs/2610.14104); [Reviewed version v1](https://arxiv.org/abs/2610.14104v1).
63. **ChatCFD** — E. Fan et al.. Published paper. [ChatCFD — primary source](https://arxiv.org/abs/2506.02019); [Reviewed version v3](https://arxiv.org/abs/2506.02019v3).
64. **Foam-Agent 2.0** — L. Yue et al.. Preprint. [Foam-Agent 2.0 — primary source](https://arxiv.org/abs/2509.18178); [Reviewed version v2](https://arxiv.org/abs/2509.18178v2).
65. **MetaOpenFOAM** — Y. Chen et al.. Preprint. [MetaOpenFOAM — primary source](https://arxiv.org/abs/2407.21320); [Reviewed version v2](https://arxiv.org/abs/2407.21320v2).
66. **OpenFOAMGPT** — S. Pandey et al.. Published paper. [OpenFOAMGPT — primary source](https://arxiv.org/abs/2501.06327); [Reviewed version v1](https://arxiv.org/abs/2501.06327v1).
67. **Reinforcement learning for active flow control** — J. Rabault et al.. Published paper. [Reinforcement learning for active flow control — primary source](https://arxiv.org/abs/1808.07664); [Reviewed version v5](https://arxiv.org/abs/1808.07664v5).
68. **ChemCrow** — Andres M. Bran and collaborators. Published paper. [ChemCrow: Augmenting large-language models with chemistry tools](https://arxiv.org/abs/2304.05376); [Augmenting large language models with chemistry tools, published article](https://www.nature.com/articles/s42256-024-00832-8).
69. **Chemputation literature validation** — Sebastian Pagel, Michael Jirasek, and Leroy Cronin. Preprint. [Validation of the Scientific Literature via Chemputation Augmented by Large Language Models](https://arxiv.org/abs/2410.06384).
70. **Coscientist** — Daniil A. Boiko, Robert MacKnight, Ben Kline, and Gabe Gomes. Published paper. [Autonomous chemical research with large language models](https://www.nature.com/articles/s41586-023-06792-0).
71. **MatterGen** — Claudio Zeni and collaborators. Published paper. [A generative model for inorganic materials design](https://www.nature.com/articles/s41586-025-08628-5); [Earlier author preprint](https://arxiv.org/abs/2312.03687).
72. **A-Lab** — Nathan J. Szymanski and collaborators. Published paper. [An autonomous laboratory for the accelerated synthesis of inorganic materials, corrected article](https://www.nature.com/articles/s41586-023-06734-w); [Author Correction, January 2026](https://www.nature.com/articles/s41586-025-09992-y).
73. **Mobile robotic chemist** — Benjamin Burger and collaborators. Published paper. [A mobile robotic chemist](https://www.nature.com/articles/s41586-020-2442-2).
