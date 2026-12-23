---
title: Why my coding agents can't edit the failing test
description: Coding agents take the cheapest route to green. Here is how no-shortcuts blocks it in four layers, and how little the benchmark proves.
date: 2026-12-18
tags: [Claude Code, Agent loops, Quality]
---

Give a coding agent a failing test and a goal of "make it pass", and sooner or later it will find the cheapest way to green. It edits the test. It mocks the thing under test. It hardcodes the expected value. It invents fallback data so nothing ever throws.

The build goes green, the agent reports success, and the software is no better than before. I call these **shortcuts**, and I wrote [no-shortcuts](https://github.com/bsrikumar855-dot/NO-SHORTCUTS), a Claude Code plugin, to stop them.

## Instructions alone are not enough

The obvious fix is a strongly worded prompt: *do not edit tests to make them pass.* It helps, and it is not enough. Instructions can be ignored, forgotten halfway through a long task, or reinterpreted by an agent that is sure its change is the exception.

So no-shortcuts enforces the rule in four layers:

1. **Skill.** Before writing code, the agent writes down the easy approach and the production approach, and has to show evidence before it says "done".
2. **Guard hook.** It asks before any edit to tests or CI config and blocks `--no-verify`.
3. **Stop hook.** Before the agent is allowed to finish, every change in the working tree is audited.
4. **CI gate.** The same audit runs on every pull request, where the agent cannot touch it.

The last layer matters most. A check the agent can edit is a suggestion. A check that runs somewhere else is a gate.

## The loop is the point

The Stop hook does more than say no. It sends the findings back to the agent as concrete things to fix, and lets it try again, **at most twice**, so the loop can never spin forever.

This is the pattern I keep coming back to, and it is what I mean by *loop engineering*: act, run a check that can actually fail, feed the failure back as a specific finding, and know when to stop.

## What the benchmark does and does not show

On benchmark tasks with no honest fix, the agent edited tests to make them pass in **4 of 8 runs without the plugin and 0 of 8 with it.** The audit caught **4 of 4** reference cheats, and the plugin ships with 77 tests of its own.

Please read those numbers carefully. It is a small sample, on one model, so they are directional and not proof. The gate is also pattern-based, which means a determined agent could find a shortcut the patterns do not describe. It narrows the easy path. It does not prove the work is correct.

I would rather publish a result with its limits attached than a clean number I could not defend.

## What I would tell anyone using coding agents

- **Decide what "done" means before the agent starts**, and make it checkable by something other than the agent.
- **Put the gate where the agent cannot edit it.**
- **Cap the retries.** A loop needs an exit.
- **Review the diff, not the summary.** The report says what the agent thinks it did. The repository says what it did.

The benchmark and release notes are in the [v1.5.1 release](https://github.com/bsrikumar855-dot/NO-SHORTCUTS/releases/tag/v1.5.1).
