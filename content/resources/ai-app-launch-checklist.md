---
title: "Checklist: what your AI-built app is missing before launch"
description: "AI gives you the demo. These 15 checks are the gap between a demo and an app that survives real users."
date: 2026-12-01
lang: en
tags: [launch, checklist, security]
keyword: SAFE
draft: true
---

The code your AI wrote works on your laptop. The question is: does it work when 50 users show up, or one person tries to break it?
Go through this list before you share the link. Tick each item when it's done.

## Security

- [ ] No API keys anywhere in the frontend code (search the client folder for `sk-` and `key`)
- [ ] `.env` is in `.gitignore` and was never pushed to GitHub
- [ ] Every server route checks who the user is, not just the UI
- [ ] A user can't read another user's data by changing a number in the URL
- [ ] Passwords are stored hashed, never as plain text

## Data

- [ ] Your database has automatic backups, and you've restored one at least once
- [ ] Every user input is validated on the server (length, type, allowed values)
- [ ] Deleting an account actually deletes the user's data

## When it grows

- [ ] Every expensive endpoint (SMS, AI calls) has a rate limit
- [ ] You set a monthly spend cap in your AI provider's dashboard
- [ ] Heavy pages don't load every row from the database at once

## When something breaks

- [ ] Errors reach you (logs or alerts), not just the user's screen
- [ ] Error messages are clear to the user and don't leak server details
- [ ] You know how to roll back to the previous version in minutes

## Before you ship

- [ ] You tested the app on a real phone, on a slow connection

> Can't tick an item? Ask your AI about that item specifically. Don't ask it to "review the code": ask it to prove the item is done.
