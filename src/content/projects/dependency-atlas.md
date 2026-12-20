---
title: "Dependency Atlas"
summary: "Mapping job dependencies to find groups that can migrate together."
tags: ["Neo4j", "Python", "Graph theory"]
---

A scheduler migration gets complicated when jobs owned by different teams depend on each other. I model jobs as nodes and their conditions as directed edges in Neo4j.

First I look for disconnected groups. Within a connected group, I look for the few links holding otherwise separate workflows together. Those links tell me where to start a conversation with the owners.
