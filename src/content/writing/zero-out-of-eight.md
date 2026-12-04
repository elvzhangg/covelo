---
title: Zero Out of Eight Is Not a Hard Task
description: A 0% pass rate tells you to look closer. It doesn't prove the task is hard. Here is how we sort hard tasks from broken ones, and what quality should mean for RL environments.
category: Perspective
date: 2026-11-15
image: ../../assets/writing/zero-out-of-eight.svg
imageAlt: Abstract row of open marks, one of them filled
---

When you build agentic training and evaluation tasks for long enough, you get attached to a certain number. You run a frontier model against a task several times, it fails every time, and it feels like you made something good. The model couldn't do it, so the task must be hard. Hard tasks are what buyers ask for.

We've learned not to trust that feeling. Over many audits, the most important thing we've learned is that a 0% pass rate is not evidence of difficulty. Often the task is simply broken.

## How the tasks are built

An agentic coding or infrastructure task, as we build and deliver it, has three parts. The first is a containerized environment. The second is a task prompt describing what needs to happen. The third is an automated verifier that decides whether it happened. With these, we ship a golden reference solution: a known-good path from the starting state to a passing verifier.

The first rule comes before any talk of difficulty. Every task has to pass its own golden solution, every time, before anything else happens. If the reference solution fails or passes only sometimes, the task isn't ready for calibration. Your verifier, environment or solution has a problem, and you need to know which one.

Once a task passes its golden solution reliably, we calibrate. We run a strong model against it several times, typically eight, and look at how many attempts pass. Buyers want tasks that are hard but solvable, so the target is a low but nonzero pass rate. A ceiling of three passes out of eight is a reasonable working target. Tasks the model solves seven or eight times out of eight are saturated. They need hardening, or they get dropped.

## Where zero comes from

The problem is with the tasks at the bottom. When a task scores zero out of eight, we triage it by hand. Some of those tasks really are hard: the model fails because the work demands reasoning or persistence it doesn't yet have. Many aren't. The failures we find most often fall into a few groups.

**Verifier bugs.** The check is wrong. It looks for a file at the wrong path, parses output too strictly, or encodes an assumption the golden solution happens to meet but the prompt never states.

**Over-strict checks.** The verifier accepts only one correct answer when many exist. The model fixes the bug in a reasonable way, just not the way the author had in mind.

**Ambiguous prompts.** The task can be read two ways, and the verifier rewards only one of them. A careful engineer could pick the other reading and be right.

**Unstated constraints.** The golden solution depends on information that appears nowhere in the prompt or the environment. To the author it's obvious, because the author wrote it.

**Environment limits.** The container itself makes success impossible. A typical case is a memory cap set so low that a correct solution gets killed for running out of memory partway through. The model did the right thing and the sandbox punished it.

Every one of these is a false negative. In evaluation, a false negative makes a model look worse than it is. In reinforcement learning the damage is worse. A task that can't be passed gives no reward signal, so the model learns nothing from it. And a task that can only be passed by matching some unstated quirk of the verifier teaches the model to match quirks. The model learns the wrong lesson, at scale, and with real confidence.

So for us, a zero is a question we have to answer: is this task hard, or is it broken? We don't count a task as hard until someone has answered that.

## Fix the task, not the difficulty

When triage finds a broken task, there's a tempting shortcut: make it easier until something passes. Loosen the requirements, add hints to the prompt, cut a step. Resist it. If the task was hard for good reasons, weakening it destroys the thing that made it valuable.

The right fix goes where the defect is. If the verifier is wrong, fix the verifier. If the prompt is ambiguous, rewrite the prompt so only one reading holds. If the environment is starving the solution, set the resource limits on purpose. After the fix, run calibration again. Some of these tasks stay at zero and turn out to be really hard. Others land in the target range. Either way, you now know which one you have.

## Noise is real at small k

Pass rates near the edges get attention. The ones near the middle are trickier. With eight attempts, the difference between two passes and four is often just sampling noise. One run can't tell you whether a task belongs inside or outside your difficulty band. We judge borderline tasks by pooling several calibration rounds, not by the result of a single run. That's slower, and it avoids making confident decisions on the basis of chance.

## Reproducibility is part of quality

A task's difficulty can drift even when nobody touches it. If dependencies aren't pinned, a package update next month can change the behavior, break the verifier, or quietly make the task easier. A task calibrated today can be a different task by the time a buyer trains on it.

So we treat container hygiene as a quality issue, not a style preference. Pin every dependency. Use multi-stage builds so build-time artifacts don't end up in the runtime image. Watch for layers that copy a solution in and delete it later. The file is gone from the final filesystem, but it's still in the image history, and a capable agent can find the answer. Set resource limits deliberately and write them down, rather than inheriting whatever default was there.

## What quality should mean

For RL environments, quality isn't one number, and it certainly isn't a low pass rate. A good task passes its own golden solution every time. It fails models for reasons that reflect real ability and not defects in the harness. Its difficulty is measured carefully enough to separate signal from noise. It behaves the same way next quarter as it does today.

None of this is glamorous. Mostly it's patient work: reading failed trajectories, arguing over whether a verifier is fair, re-running calibrations. But that work is what separates a dataset that teaches a model something from one that only looks hard.
