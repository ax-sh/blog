---
title: 'Github cli'
description: ''
pubDate: 'Nov 30 2026'
heroImage: '../../assets/blog-placeholder-2.jpg'
---

# Runs in progress right now

```sh
gh run list --status in_progress
```

# Last 5 runs, any status (queued, in_progress, completed)

```sh
gh run list --limit 5
```

# Only runs of a specific deploy workflow

```sh
gh run list --workflow deploy.yml --limit 5
```

# Live-follow the in-progress run until it finishes

```sh
gh run watch $(gh run list --status in_progress --limit 1 --json databaseId --jq '.[0].databaseId')
```
