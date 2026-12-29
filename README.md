# Irth | إرث

**An Arabic narrative science adventure — prototype**

Irth is a university student team's educational game concept for Impact Lab 2027, in the educational excellence track. It aims to help Arabic-speaking learners practice scientific critical thinking by making predictions, gathering evidence, testing hypotheses and transferring discoveries to new situations. The intended audience is approximately ages 10–14.

## Try the prototype

Open `index.html` in a modern browser, or serve the repository locally:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000. No dependencies, API keys, account or internet connection are needed.

The first playable exercise is set in a river village. A learner chooses whether to investigate why a steel boat can float, predicts what will happen, tests equal-mass shapes in water, compares evidence and applies it to a cargo mission.

## Current status

This is an early browser-based proof of concept, not the planned 3D adventure game. The experiment uses simplified static buoyancy assumptions; it is not a fluid-dynamics simulator. The team has not yet established public adoption, download figures or measured learning gains. See [learning design](learning-design.md) and [roadmap](roadmap.md).

## Why Arabic?

Irth aims to fill a gap in locally relevant Arabic-language learning experiences grounded in scientific inquiry rather than memorization. Its intended beneficiaries are learners, educators and families. These intended benefits remain hypotheses to evaluate with users.

## Technical structure

- `index.html`: accessible, mobile-friendly Arabic interface
- `game.js`: state, player choices, and feedback
- `physics.js`: simplified buoyancy model
- `style.css`: UI and visual feedback
- `physics.test.js`: automated model checks

Run tests with Node.js 18+:

```sh
node --test physics.test.js
```

## Licensing

This prototype is released under the MIT License. See [LICENSE](LICENSE).
