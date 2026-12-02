---
name: app-emails
description: Write the 9 transactional emails every real app needs (account, money, security) in your product's voice, and check that your domain is set up so Gmail and Outlook deliver them. Use when you are launching an app, adding auth or payments, or your emails land in spam.
---

# App emails: the 9 your app needs, and the 2 settings that make them arrive

Free resource from Eskander Taher (@eskander_taher) · eskander-taher.dev/community/app-emails

## How to use
Put this folder in `~/.claude/skills/app-emails/` (Claude Code) or paste this file into any AI chat, then say:
"Write my app emails. App: <name>, what it does: <one line>, sender: <you@yourdomain>, tone: <friendly / formal>,
languages: <en, ar, …>, email provider: <Resend / Postmark / SES / SendGrid / other>."

## Language
Answer in the language the user writes in. Write the emails in the languages the user lists; when the app is Arabic,
write them in Arabic (right-to-left HTML: `dir="rtl"`, `lang="ar"`), keeping technical terms (SPF, DKIM, DMARC) in English.

## Step 1: ask before writing (once)
Ask for anything missing from: app name, one-line description, sender address and reply-to, support contact, brand tone,
languages, the email provider, and the app's real links (sign-in, billing, settings). Never invent a link or a policy.

## Step 2: write the 9 emails
For each one give: **subject** (under 50 characters), **preview text** (under 90), **HTML body** (simple, one column,
one button), **plain-text body**, and the **variables** it needs (`{{name}}`, `{{link}}`, `{{expires_in}}` …).

**Open the door**
1. **Confirm your email**: one button, the link expiry stated, "didn't sign up? ignore this email".
2. **Reset your password**: the link expires (say when), it works once, "didn't ask? your password is unchanged".
3. **Welcome**: the one next step that gets the user to value; no feature tour.

**Bring the money**
4. **Receipt / invoice**: amount, date, what was bought, payment method (last 4 digits only), a link to billing.
5. **Payment failed**: what failed, when access stops if nothing changes, one button to update the card. No blame.
6. **Renewal reminder**: sent before the renewal date, with the amount and a one-click way to cancel or change the plan.

**Protect the account**
7. **New sign-in**: device, approximate place, time; "not you? secure your account" button.
8. **Password changed**: when, and what to do if it wasn't them.
9. **Account deleted**: what was deleted, what is kept and why (e.g. invoices for tax law), how long before it's final.

Rules for all 9:
- Transactional means no marketing inside: no newsletter blocks, no upsell banners.
- Never put a password, a full card number or a secret token in an email body.
- Every link goes to your own domain, over HTTPS.
- Same sender for all account and security emails, so users learn to trust it.

## Step 3: check the domain (this is why emails land in spam)
Since February 2024 Gmail requires every sender to authenticate with SPF or DKIM, and senders of 5,000+ emails a day
to Gmail to have SPF, DKIM and DMARC (Google's "Email sender guidelines"). Check yours:

```bash
dig +short TXT yourdomain.com | grep -i spf            # SPF: one record, includes your provider
dig +short TXT <selector>._domainkey.yourdomain.com      # DKIM: the selector your provider gives you
dig +short TXT _dmarc.yourdomain.com                     # DMARC: start with p=none, then quarantine
```

- **SPF**: one TXT record on the root, e.g. `v=spf1 include:<your provider> ~all`. Only one SPF record per domain.
- **DKIM**: the CNAME/TXT records your provider shows in its dashboard ("verify domain").
- **DMARC**: `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com` to start; move to `p=quarantine` once reports are clean.
- Send from a subdomain (e.g. `mail.yourdomain.com`) if you also send marketing, so one can't hurt the other.

Then send one of each email to a Gmail address and open "Show original": SPF, DKIM and DMARC should all say PASS.

## Step 4: hand-off
Give the user: the 9 templates in their provider's format (or as files), the DNS records to add, and the 3 checks above.
