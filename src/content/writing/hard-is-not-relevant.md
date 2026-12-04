---
title: Hard Is Not the Same as Relevant
description: Difficulty is easy to manufacture. Relevance is what makes training and evaluation data worth paying for.
category: Research note
date: 2026-10-30
image: ../../assets/writing/hard-is-not-relevant.svg
imageAlt: Abstract paths, one closed and one opening outward
---

Anyone who builds training data for frontier models learns fast that buyers want hard tasks. That makes sense. Easy tasks are already saturated and teach little. But "hard" has turned into a stand-in for "valuable," and it's a weak one. There are many ways to make a task hard. Only some of them have anything to do with what models are actually used for.

## Difficulty you can manufacture

Take a task that asks an agent to reimplement a well-known command-line tool from scratch, with all its flags and edge cases. It's hard. Models will fail it often. It will calibrate well and look good in a difficulty report.

But nobody actually does that work. Engineers don't rewrite mature tools from scratch. They use them, configure them, chain them together, and debug them when they break. A model that gets better at the reimplementation task has gotten better at something narrow and artificial. Its difficulty is real, but it doesn't measure anything useful.

The same trap shows up in many forms: puzzles dressed up as engineering, constraints added only to push the pass rate down, tasks whose difficulty comes from obscurity and not from depth. Each one adds difficulty without adding relevance.

We would rather difficulty came from real work. Some examples: an SRE incident where the symptom shows up three services away from the cause. A root-cause analysis where the logs are noisy and the first hypothesis is wrong. A release pipeline that fails only under a specific combination of configuration and timing. An infrastructure problem that takes reading documentation, forming a theory, testing it, and changing course. These tasks are hard because the work is hard. A model that improves on them has improved at something people need done.

## Benchmarks drift from use

There's a broader pattern behind this. Evaluation data drifts away from real use over time. Models get tuned against whatever is measurable, and what's measurable tends to be what's convenient to build and grade: self-contained problems, clean inputs, single correct answers, English text from the open web. Scores go up, but usefulness doesn't keep pace, because the measurement and the job have pulled apart.

Aligning research with real-world use means narrowing that gap on purpose. In practice we think about three things.

First, sample tasks from actual workflows, not from a designer's sense of what's challenging. Start with what practitioners actually spend their time on, and where they get stuck, and build from there.

Second, look beyond English-centric web data. Models are used across many languages and markets, with different conventions, documents and expectations. An evaluation suite drawn mostly from one language and one corner of the internet tells you little about performance anywhere else.

Third, pay attention to the failures users actually hit. The most useful evals capture the specific ways models let real users down: misreading a constraint, losing track of state across a long task, producing something that looks plausible but is wrong. Those failures should shape the data, not the other way around.

Evaluating on real tasks also means evaluating under real constraints: limited context, imperfect inputs, tools that behave the way production tools behave. An eval with those constraints removed is measuring a different, easier world.

## Scope and provenance belong in the spec

Relevance is easiest to protect at the start. For rubric-graded, document-heavy tasks, such as multi-file knowledge-work deliverables where a model has to produce something a professional would recognize as finished, we agree on a target distribution of task types with the buyer before production begins. Without that, a dataset drifts toward whatever is easiest to write, and the mix that arrives doesn't match the mix that was needed. Each task is then audited against a written guideline that covers many dimensions, not a single overall impression of quality.

Provenance belongs in the spec too. Every artifact should be labeled by source: proprietary material from outside the web, material created specifically for the task, or material taken from the public web. The label matters for two reasons. One is contamination. Web-sourced content is far more likely to be in a model's pretraining data already, which weakens it for both training and evaluation. The other is rights. Buyers need to know what they're allowed to do with what they bought. A dataset without provenance labels makes the buyer guess on both counts.

## What this means for how data is priced

These choices are becoming visible in the market. Buyers increasingly pay a premium for exclusive data. It's typically priced per task, and often comes with volume commitments such as bundles or guaranteed weekly throughput. That model is reasonable, but only if the premium is earned.

We think three things justify it: exclusivity, provenance, and quality the buyer can verify. Exclusive data that is contaminated, or whose quality can't be checked, isn't worth a premium. Data that is merely difficult, with no clear source and no evidence it reflects real work, is a commodity no matter how low its pass rate. And commodity data races to the bottom on price, because there's nothing to compete on except cost.

How quality gets verified matters as much as the claim. In our experience, the real mechanism is the buyer's feedback loop: audit reports that flag specific problems in specific tasks, followed by fixes. Vendors should welcome that pushback, not manage it. We think the useful number to publish is the fix rate, how many flagged issues were resolved and how quickly. Volume says how much was delivered. Fix rate says whether anyone was listening.

## The standard we hold ourselves to

The question we try to ask of every task is not "is this hard?" but "is this hard in a way that matters?" Does the difficulty come from work people actually do, in the languages and settings where they do it? Is the task's source documented? Can the buyer check what we claim? Hard tasks are easy to produce in volume. Relevant, verifiable tasks are harder to produce, and they're what's worth paying for.
