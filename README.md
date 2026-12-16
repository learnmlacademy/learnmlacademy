# LearnMLAcademy

Learn machine learning by changing one input, predicting the result and checking your answer. Start with [the first lesson](https://www.learnmlacademy.com/learn/what-is-ml), explore [the curriculum](https://www.learnmlacademy.com/curriculum) or choose from [12 project handbooks](https://www.learnmlacademy.com/projects).

## Try an experiment in the browser

- [Gradient descent](https://www.learnmlacademy.com/learn/gradient-descent) — Change the learning rate and predict where the next update will land.
- [Agent memory](https://www.learnmlacademy.com/learn/agent-memory) — Follow a stale write and test whether an expired preference can still be recalled.
- [Retrieval and reranking](https://www.learnmlacademy.com/learn/advanced-rag) — Locate the step where a system loses the evidence needed to answer a question.

## Four standalone Python projects

Download a single project as a **ZIP** and open the README in the extracted folder. Choose the **Git bundle** if you want a local repository with its own history. Each project includes an architecture diagram, source files, setup instructions and tests.

| Handbook | Python | First exercise | Download |
| --- | --- | --- | --- |
| [PDF question answering](https://www.learnmlacademy.com/projects/pdf-rag) | 3.12 | Find the cancellation rule on page 3. | [ZIP](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/pdf-rag.zip) · [Git bundle](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/pdf-rag.bundle) |
| [Research assistant](https://www.learnmlacademy.com/projects/ai-research-assistant) | 3.12 | Check three quotations against the classroom notes. | [ZIP](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/ai-research-assistant.zip) · [Git bundle](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/ai-research-assistant.bundle) |
| [FastAPI model service](https://www.learnmlacademy.com/projects/model-to-production) | 3.13 | Switch the active model and verify a rollback. | [ZIP](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/model-to-production.zip) · [Git bundle](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/model-to-production.bundle) |
| [Content creator](https://www.learnmlacademy.com/projects/ai-content-creator) | 3.12 | Review a bookshop campaign for unsupported claims. | [ZIP](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/ai-content-creator.zip) · [Git bundle](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/ai-content-creator.bundle) |

For example, after downloading the PDF project bundle, run these commands in your downloads folder.

```sh
git clone pdf-rag.bundle pdf-rag
cd pdf-rag
```

Each bundle contains one standalone commit. Its Git remote points to the local bundle. For file verification, compare the SHA-256 hash of the downloaded file with [the published checksums](https://raw.githubusercontent.com/learnmlacademy/learnmlacademy/main/downloads/projects-2026-12-16/SHA256SUMS).

All four projects have a free local path. The model service downloads an IBM sample and checks its hash. The three Streamlit applications include offline examples. Optional model providers may charge for usage. Keep private data and credentials out of examples and commits.

## Practice guides

- [How an assistant can forget a correction](docs/practice/agent-memory.md) — Which version should a stale writer be allowed to overwrite?
- [Who can use an MCP tool?](docs/practice/mcp-permissions.md) — What should an assistant say when the account cannot read a calendar?
- [Diagnose a wrong RAG answer](docs/practice/rag-retrieval.md) — What changes if you supply the right policy passage yourself?
- [Should you roll back before labels arrive?](docs/practice/model-rollback.md) — How can you tell which model is actually serving requests?
- [Choose a fraud model with only 60 reviews](docs/practice/fraud-thresholds.md) — Which ranking would catch the most fraud in the available review slots?

## Run the website locally

Use Node.js 22 and npm. From the root of this repository, install the locked dependencies and start Vite.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before proposing changes. The production build checks prerendered pages, links, structured data, project coverage and preservation of lesson content. Run `python3 tests/test_seo_tools.py` to check the standalone exports and the weekly comparison tool.

[About LearnMLAcademy](https://www.learnmlacademy.com/about) · [Suggest a correction](https://www.learnmlacademy.com/contact)
