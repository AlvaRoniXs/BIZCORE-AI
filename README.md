# BIZCORE-AI

**An open-source business intelligence and automation plugin for Claude Code.**

BIZCORE-AI is a modular business assistant for research, strategic planning, analysis, and operational workflows. It is designed as a Claude Code plugin, not as a standalone chatbot.

## Install

Requirements: [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) with plugin support.

In a terminal, run:

```bash
claude plugin marketplace add AlvaRoniXs/BIZCORE-AI
claude plugin install bizcore-ai@bizcore-ai-marketplace
```

Or, from inside a Claude Code session, run:

```text
/plugin marketplace add AlvaRoniXs/BIZCORE-AI
/plugin install bizcore-ai@bizcore-ai-marketplace
```

After installation, restart Claude Code if the plugin is not active yet. Check the installation with:

```bash
claude plugin list
```

To update the marketplace later:

```bash
claude plugin marketplace update bizcore-ai-marketplace
```

To try the repository locally without installing it permanently, clone the repository and run `claude --plugin-dir .` from its root.

## Features

### Business modules

- **Social Media Intelligence** - research and content strategy.
- **E-commerce Intelligence** - market, product, and competitor research.
- **Trading Research** - market research and historical analysis only.
- **Agency Management** - business strategy and operational planning.
- **Website Development** - website architecture and technical planning.

### Specialized agents

- Business strategy
- Research and market analysis
- E-commerce research
- Growth analysis
- Agency management
- Trading research
- Website architecture

### Skills

- Overview
- Analysis
- Opportunities
- Strategy
- Tasks
- Reports
- Weekly reviews
- Web research

## Research foundation

The current research foundation provides:

- JSON Schema validation.
- Persistent research record storage.
- Research record retrieval and listing.
- A command-line interface.
- A provider-independent research pipeline.
- Automated tests.

## Development

Requirements:

- Node.js 22 or newer.
- npm.

Clone the repository:

```bash
git clone https://github.com/AlvaRoniXs/BIZCORE-AI.git
cd BIZCORE-AI
npm install
```

Run the test suite:

```bash
npm test
```

Validate a research record:

```bash
npm run validate -- research path/to/record.json
```

Research CLI:

```bash
npm run research -- list
npm run research -- get RES-001
npm run research -- save path/to/record.json
```

Supported validation types are `business`, `research`, and `opportunity`. Research records are validated before they are stored.

## Project structure

```text
.claude-plugin/   Claude Code plugin and marketplace manifests
agents/           Specialized business agents
core/             Shared logic and research infrastructure
data/             Public example data
schemas/          JSON data schemas
skills/           Claude Code skills
tests/            Automated tests
.github/          CI workflows
```

## Safety principles

BIZCORE-AI must not independently:

- Execute financial trades.
- Spend money or purchase products.
- Publish or send content.
- Contact third parties.
- Perform destructive production changes.

External actions require explicit user approval. Research outputs must distinguish verified facts, source claims, assumptions, and interpretations. The system must not fabricate sources, metrics, or research findings.

## Contributing

Contributions are welcome. Please read:

- [Contributing Guidelines](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

## License

BIZCORE-AI is distributed under the [MIT License](LICENSE).

## Roadmap

- [x] Initial Claude Code plugin structure.
- [x] Specialized agents and skills.
- [x] JSON Schema validation.
- [x] Persistent research storage.
- [x] Research command-line interface.
- [x] Provider-independent research pipeline.
- [x] Automated research tests.
- [x] GitHub Actions CI.
- [x] Initial public release (v0.1.0).
- [ ] Expand automated test coverage.
- [ ] Add research provider integrations.
- [ ] Expand business modules.

## Project status

**Early development - version 0.1.0.** Interfaces and features may change as the project evolves.

---

Built for modular, evidence-based business intelligence.
