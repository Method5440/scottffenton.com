---
title: "Jiller"
summary: "Treating scheduler job definitions as code."
tags: ["Python", "Parsing", "Automation"]
---

A job definition can contain nested conditions, references to jobs on other instances, and time constraints. A small change in how a parser groups AND and OR can change when a job runs.

I work with structured representations of those rules so I can inspect, validate, and translate definitions. I want unsupported conditions to be easy to spot before a job reaches production.
