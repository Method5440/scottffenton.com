---
title: "Opticon"
summary: "Exploring process activity through system events."
tags: ["Linux", "Sysdig", "Observability"]
---

When a job runs twice as long as expected, total runtime gives me very little to work with. I want to see what the process and its children were doing while time passed.

Opticon explores how to ingest Sysdig events for that investigation. One question I’m interested in is how to distinguish frequent small file operations from a handful of slow reads on a network share.
