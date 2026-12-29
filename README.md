# Richie — gamified financial education

**ProdHacks finalist · February 2025 · WealthMeUp.Ai product concept**

Richie is a money-tree companion designed to turn episodic financial transactions into consistent financial learning. The project explores how short lessons, progression-based rewards and relevant educational content can support engagement with a financial education product.

This repository contains a polished, interactive **portfolio demo**, evolved from the original HTML and Tailwind CSS hackathon mockup. It is not the live WealthMeUp.Ai product.

## Try the demo

Open **index.html** in a browser, or serve this directory locally:

```bash
python3 -m http.server 8000
```

Navigate to `http://localhost:8000`. No package installation, API keys, account, model download, or external service is required. Serving the files rather than opening them directly is recommended for consistent browser storage.

### Suggested recruiter walkthrough

1. **Overview:** meet Richie and inspect XP, learning progress, and the sample balance.
2. **Learn:** choose a focus, complete a quiz, and watch XP and the level update. The next suggested lesson changes as topics are completed.
3. **Calculator:** change hypothetical inputs to see the mechanics of monthly compounding.
4. **Rewards & Wallet:** simulate a fictional cashback offer and view the updated sample ledger and goal progress.
5. **Project:** read the product strategy, planned KPIs, technical approach, and proposed Mistral framework.

Use **Reset demo** at the bottom of any page to restore the initial sample state.

## Product strategy

The original team explored customer pain points and competitive research, gathered input from WealthMeUp.Ai's CEO and engineering team, and synthesized commercial priorities and technical requirements into a product concept, roadmap and executive pitch.

- **Acquisition target:** 100K → 450K downloads (4.5×; a pitch baseline and projection, not achieved growth).
- **Engagement signals:** lesson starts, completions, quiz performance and XP activity.
- **Retention:** proposed week-one and month-one return rates.
- **Learning quality:** proposed quiz accuracy and recommendation usefulness.

These are proposed metrics, not collected production results.

## Technical implementation

| Area | Portfolio demo |
| --- | --- |
| Frontend | Semantic HTML, custom responsive CSS and vanilla JavaScript; the original hackathon used HTML and Tailwind CSS |
| State | Browser localStorage for completion, selected focus, claimed rewards and sample goals |
| Recommendations | Deterministic rules prioritize unfinished lessons matching the selected focus |
| Gamification | Quiz validation, one-time XP awards, levels and a progress indicator |
| Calculator | Monthly compounding with end-of-month contributions; validates input and handles zero rates |
| Transactions | Fictional offers and a simulated wallet ledger; no bank connection, purchases, transfers or real balances |
| Deployment | Static GitHub Pages workflow with a test step |

### Proposed AI framework (not implemented)

The team proposed fine-tuning an open-weight Mistral LLM to deliver personalized financial education insights. A conceptual implementation path is:

1. Curate reviewed financial education examples and learner questions.
2. Fine-tune an open-weight Mistral model using domain-specific examples and structured learner context.
3. Evaluate relevance, factual accuracy, privacy, and inappropriate recommendations before deployment.
4. Serve validated educational content and monitor output quality.

**No LLM was actually fine-tuned, trained, or deployed for this prototype.** The current recommendations are deterministic and the content is static. No user data is sent to any API.

## Repository layout

```
index.html            Overview / Richie dashboard
course.html           Learning and quizzes
calculator.html       Educational calculator
deals.html            Simulated rewards
portfolio.html        Demo wallet and goals
project.html          Product case study
styles.css            Responsive design system
app.js                Shared UI, state and interactions
images/               Mascot and lesson artwork from the original prototype
tests/smoke.test.cjs   Dependency-free smoke tests
.github/workflows/    GitHub Pages test and deploy workflow
```

## Verification

Run the included Node.js smoke tests (Node 18+):

```bash
node --check app.js
node tests/smoke.test.cjs
```

The tests exercise the shared renderer and interaction handlers in a minimal DOM harness, including valid/invalid quiz responses, one-time XP and reward claims, preference changes, storage, calculation edge cases, reset, and local navigation/assets. They are not real-browser end-to-end or visual tests.

## Deploy on GitHub Pages

1. Create a GitHub repository (e.g. `richie`) and upload the contents of this folder to its root, including the hidden `.github` directory. If updating the existing project, remove obsolete files that are no longer used.
2. Commit to the `main` branch.
3. In repository **Settings → Pages**, choose **GitHub Actions** for the source.
4. In **Actions**, run the included **Test and deploy Richie to GitHub Pages** workflow if it has not started automatically.
5. After deployment succeeds, use the URL shown in **Settings → Pages**. For a standard project repository, the expected format is:
   `https://YOUR-USERNAME.github.io/richie/`

The repository uses relative links and assets, so the demo works from a GitHub Pages project subdirectory. Verify the published URL in an incognito browser before adding it to a resume.

## Scope and credits

- Independent student-team hackathon concept, refined for portfolio demonstration.
- Original Richie illustration and lesson artwork retained from the provided project. Confirm permissions for public redistribution and acknowledge teammates/asset creators before making the repository public.
- All balances, rewards, and calculator inputs are illustrative; course content is educational, not individualized investment guidance.
- No affiliation beyond the original project context is implied. No production service, real user analytics, or live market data are claimed.
