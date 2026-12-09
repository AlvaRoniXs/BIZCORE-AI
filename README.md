# BIZCORE-AI

**An open-source business intelligence and automation plugin for Claude Code.**

BIZCORE-AI is a modular business assistant designed to support research, strategic planning, analysis and operational workflows through specialized agents and skills.

It is built as a Claude Code plugin, not as a standalone chatbot.

## Features

### Modular business intelligence

BIZCORE-AI is organized into specialized business modules:

- **Social Media Intelligence** â€“ research and content strategy.
- **E-commerce Intelligence** â€“ market, product and competitor research.
- **Trading Research** â€“ market research and historical analysis only.
- **Agency Management** â€“ business strategy and operational planning.
- **Website Development** â€“ website architecture and technical planning.

### Specialized agents

The project includes specialized agents for:

- Business strategy
- Research and market analysis
- E-commerce research
- Growth analysis
- Agency management
- Trading research
- Website architecture

### Skills

Available skills include:

- Overview
- Analysis
- Opportunities
- Strategy
- Tasks
- Reports
- Weekly reviews
- Web research

### Research foundation

The current research foundation provides:

- JSON Schema validation.
- Persistent research record storage.
- Research record retrieval and listing.
- A command-line interface.
- A provider-independent research pipeline.
- Automated tests.

## Project structure

```text
.claude-plugin/   Claude Code plugin manifest
agents/           Specialized business agents
core/             Shared logic and research infrastructure
data/             Public example data
schemas/          JSON data schemas
skills/           Claude Code skills
tests/            Automated tests
```

## Requirements

- Claude Code with plugin support.
- Node.js 22 or newer.
- npm.

## Development setup

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/BIZCORE-AI.git
cd BIZCORE-AI
```

Install dependencies:

```bash
npm install
```

Run the test suite:

```bash
npm test
```

Run the research validator:

```bash
npm run validate -- research path/to/record.json
```

The validator supports these data types:

- `business`
- `research`
- `opportunity`

## Research CLI

List stored research records:

```bash
npm run research -- list
```

Retrieve a research record:

```bash
npm run research -- get RES-001
```

Save a research record:

```bash
npm run research -- save path/to/record.json
```

Research records are validated before they are stored.

## Claude Code plugin

BIZCORE-AI is designed to work within Claude Code.

The plugin manifest is located at:

```text
.claude-plugin/plugin.json
```

Plugin installation and marketplace distribution documentation will be expanded as the project moves toward its first public release.

## Safety principles

BIZCORE-AI is designed with explicit approval boundaries.

It must not independently:

- Execute financial trades.
- Spend money or purchase products.
- Publish or send content.
- Contact third parties.
- Perform destructive production changes.

External actions require explicit user approval.

Research outputs must distinguish verified facts, source claims, assumptions and interpretations. The system must never fabricate sources, metrics or research findings.

## Open source

BIZCORE-AI is distributed under the MIT License.

Contributions are welcome. Please read:

- [Contributing Guidelines](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

## Roadmap

- [x] Initial Claude Code plugin structure.
- [x] Specialized agents and skills.
- [x] JSON Schema validation.
- [x] Persistent research storage.
- [x] Research command-line interface.
- [x] Provider-independent research pipeline.
- [x] Automated research tests.
- [ ] Expand automated test coverage.
- [ ] Improve plugin installation documentation.
- [ ] Add continuous integration with GitHub Actions.
- [ ] Expand research provider integrations.
- [ ] Develop additional business modules.

## Project status

**Early development â€“ version 0.1.0**

Interfaces and features may change as the project evolves.

---

Built for modular, evidence-based business intelligence.
