---
title: "Prompt: make your AI attack its own code"
description: "A copy-paste prompt that turns your assistant from code writer into security reviewer, plus quick commands to check your secrets didn't leak."
date: 2026-11-30
lang: en
tags: [prompt, security]
draft: true
---

Ask your assistant to "review the code" and it will usually tell you everything looks great. The fix is to give it a different role: an attacker looking for a way in.

## The prompt

Copy it as is and paste it into the same chat where you built the app:

```prompt
You are now a penetration tester, not the author of this code. Your job is to find ways to break this app.
Scan the whole project and give me a list ranked from most to least dangerous. For each vulnerability:
1. The file and line
2. How a real attacker would exploit it, step by step
3. The smallest possible fix
Focus on: exposed keys, routes that don't check the user, reading another user's data, unvalidated input, and expensive endpoints with no rate limit.
Don't say the code is safe unless you've proven it for every point.
```

## Check it yourself: did a secret leak to GitHub?

Run this inside the project folder. Any output means you must rotate that key now:

```bash
git log -p --all | grep -nE "(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|api[_-]?key\s*[:=])" | head -20
git ls-files | grep -E "^\.env"
```

## After the fix

Ask it to write one test for each vulnerability it fixed, so it doesn't come back with the next edit. Then run the prompt again: the second round usually finds what the first one missed.
