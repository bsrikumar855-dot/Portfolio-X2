---
title: "The model sees the leaf. The code decides what is safe to say."
description: How Bhoomi and PRYSM Engine keep the model, and the LLM around it, away from the decisions that have to be right.
date: 2026-12-19
tags: [AI agents, Guardrails, Deterministic systems]
---

Most of the AI systems I build have one rule in common: **the model proposes, and code decides what happens next.** It is a boring rule, and it is the reason I trust the systems I ship.

Two projects show it from opposite ends. One reads a crop leaf. The other watches an agent's tool calls.

## Bhoomi: a farmer cannot afford a confident wrong answer

[Bhoomi](/projects/bhoomi.html) is a voice-first crop-health assistant for paddy farmers. A farmer sends a photo of a leaf and speaks in Marathi. There is no typing and no form to fill in.

An EfficientNet-B0 classifier looks at the leaf and proposes a diagnosis. It reaches 97.9% accuracy on validation data, which is good, and still not a promise about every leaf in every field. A wrong or overconfident chemical recommendation can damage a crop, so the diagnosis never goes straight to the farmer. It goes through a **deterministic confidence gate**, plain code and not another model, that picks exactly one of three outcomes:

1. **Advise** when the classifier is confident enough to say something useful.
2. **Ask** a clarifying question when the picture is ambiguous.
3. **Escalate** to an agronomist when it is not confident, instead of guessing.

Chemical advice gets a stricter rule. It is veto-only: it is checked against a table of registered uses, and that check can block a recommendation but can never add one. And the system never tells a farmer that a pesticide is "safe". That is a claim the system has no way to verify, so it does not make it.

The part I care about most is not accuracy. It is that "what is safe to say" is a few readable lines of code that I can test and a reviewer can audit. It is not a number the model happened to be fond of.

## PRYSM Engine: the same idea for agents

[PRYSM Engine](/projects/prysm-engine.html) applies the same split to AI agents. It sits between an agent and its tools and decides **allow or deny from a versioned policy, never from prompt text.**

If the decision came from the prompt, the thing being controlled would also be doing the controlling. A prompt-injected agent would simply talk its way past the check. With a policy gate, unknown tools, unauthorised tools, bad arguments and external actions from a tainted session are blocked before the tool runs. In the default fail-closed mode, a call the gate cannot decide on does not go through. Every decision lands in a hash-chained audit trail.

It is also honest about what it does not do:

- It does not detect or stop prompt injection itself. It limits what an injected agent is able to do.
- Provenance and session taint are asserted by the host and not verified by PRYSM.
- The audit chain is tamper-evident, not tamper-proof.
- It is an MVP and not released. The milestones M0 to M5 are done and the final review is in progress.

I would rather ship a smaller claim I can defend than a larger one I cannot.

## What I take from both

- **Put the model where uncertainty is welcome.** Perception, language and ranking are good jobs for a model.
- **Put code where the answer must be right.** Safety limits, permissions and "should we say this at all" belong in something deterministic.
- **Design the third outcome first.** "I do not know, ask a human" is a real result. Bhoomi's *escalate* and PRYSM's *fail closed* are the same instinct.
- **Write down what it does not do.** A limits section is part of the system.

If you are building something where a wrong answer has a real cost, start by drawing the line between what the model may propose and what only code may decide. Everything else gets easier once that line is on the page.
