---
layout: layouts/post.njk
langKey: en
active: blog
root: "../"
path: blog/conditional-access-2026-updates.html
title: "Conditional Access in 2026: What Changed - Luís Otoni"
headline: "Conditional Access in 2026: What Changed"
description: "A summary of the key Conditional Access changes Microsoft announced in 2026 — AI agent security, exclusion enforcement, passkeys and more, with official sources and an action checklist."
excerpt: "AI agent security, exclusion enforcement, passkeys and more — the changes Microsoft announced in 2026 and what to review now."
keywords: "Conditional Access, Microsoft Entra, Entra ID, Security, MFA, Passkeys, Zero Trust"
date: 2026-09-03
readTime: 9
categorySlug: security
tags: ["Conditional Access", "Microsoft Entra", "Security"]
icon: "🔒"
ctaIcon: "🔒"
ctaHeading: "Need to Review Your Conditional Access Policies?"
ctaText: "I can help your organization audit and adjust policies to match these changes, safely and without locking out legitimate users."
ctaButton: "Talk to a Specialist"
jsonld: |
  <script type="application/ld+json">
  {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Conditional Access in 2026: What Changed",
      "description": "A summary of the key Conditional Access changes Microsoft announced in 2026 — AI agent security, exclusion enforcement, passkeys and more, with official sources and an action checklist.",
      "image": "https://luisotoni.github.io/images/og-image.jpg",
      "author": {
          "@type": "Person",
          "name": "Luís Otoni",
          "url": "https://luisotoni.github.io/about.html"
      },
      "publisher": {
          "@type": "Person",
          "name": "Luís Otoni"
      },
      "datePublished": "2026-09-03",
      "dateModified": "2026-09-03",
      "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://luisotoni.github.io/en/blog/conditional-access-2026-updates.html"
      },
      "inLanguage": "en"
  }
  </script>
---
Microsoft changed more in Conditional Access in 2026 than in any recent year — and a good chunk of these changes alter how policies already running in production behave, without anyone needing to touch anything. Here's what actually matters, what each change implies in practice, and what's worth reviewing right now.

## 1. Security for AI agents

Conditional Access gained specific controls for **AI agent** accounts (Copilot agents and similar scenarios). Admins can now include or exclude agents from policies with precision, apply rules based on agent risk, and require compliant devices — including Windows 365 for Agents scenarios.

This came with new license plans ("Conditional Access for agents" and "ID Protection for agents"), available through Microsoft Agent 365 and Microsoft 365 E7. Rollout began in early July 2026 and was expected to complete by early August.

**Practical implication:** if the organization already uses AI agents with their own accounts (not just humans interacting through Copilot), those accounts are likely outside the scope of current Conditional Access policies. Worth mapping which agents exist in the tenant and deciding whether they fall under existing policies or dedicated ones.

## 2. Stricter enforcement for "All resources" policies with exclusions

Since **June 15, 2026**, Conditional Access policies targeting "All resources" are now enforced for client application sign-ins as well, even when resource exclusions are present in the policy.

**Practical implication:** this closes a real gap. Previously, a specific resource exclusion could unintentionally let a client-app sign-in scenario slip through that should've been covered by the broader policy. If you (or a client) have "All resources" policies combined with exclusions, behavior may have quietly changed in June — worth testing again rather than assuming it's unchanged.

## 3. Conditional Access now applies during credential registration

Starting **July 13, 2026**, policies targeting the "Register security info" action also apply to Windows Hello for Business provisioning and macOS Platform Single Sign-on registration — scenarios that were previously out of scope for these policies.

**Practical implication:** if you have a restrictive policy on "Register security info" (for example, requiring a trusted network or managed device), it now reaches more scenarios than it did before July. Worth validating that legitimate users aren't blocked while provisioning Windows Hello or macOS SSO.

## 4. Passkeys as the default authentication method

Microsoft is pushing **passkeys** as the default authentication method throughout 2026, part of a broader wave of Entra ID security updates (which also includes replacing Custom controls with External MFA).

**Practical implication:** the official recommendation is to audit existing Conditional Access policies before full rollout, specifically to ensure backend service endpoints aren't unintentionally blocked during passkey enrollment — one of the most commonly reported conflicts from organizations that already went through this transition.

## 5. SSPR will only accept formally registered methods

Starting **November 9, 2026**, self-service password reset will stop accepting phone numbers or email addresses that only exist in the directory but were never formally registered by the user as an authentication method.

**Practical implication:** this is the change with the highest potential to generate a wave of support tickets if not communicated ahead of time. Worth running a report on how many users currently rely on unregistered methods for SSPR, and running a registration campaign before November — not after.

## 6. New License Usage page

The Microsoft Entra admin center gained a license usage visibility page (Microsoft Entra ID P1, P2, and Suite), cross-referenced with real usage metrics for features like Conditional Access and risk-based Conditional Access.

**Practical implication:** it's a useful tool to justify a licensing upgrade with real usage data instead of estimates — worth bringing into your next security budget conversation.

## What To Do Now

- Map which AI agents exist in the tenant and decide their policy coverage
- Review (and re-test) "All resources" policies that have resource exclusions
- Validate that "Register security info" policies don't block legitimate Windows Hello or macOS SSO provisioning
- Audit Conditional Access policies for conflicts with passkey enrollment
- Identify how many users rely on unregistered SSPR methods, before November 9
- Use the License Usage page to support licensing decisions

## Official Sources

- [What's New in Microsoft Entra: July 2026 — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/whats-new-in-microsoft-entra-july-2026/4534631)
- [Upcoming Conditional Access change: Improved enforcement for policies with resource exclusions — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/upcoming-conditional-access-change-improved-enforcement-for-policies-with-resour/4488925)
- [Microsoft Entra ID security updates: What organizations need to do now — Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/microsoft-entra-id-security-updates-what-organizations-need-to-do-now/4522024)
- [Overview of Conditional Access Authentication Strengths — Microsoft Learn](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
- [Microsoft Entra releases and announcements — Microsoft Learn](https://learn.microsoft.com/en-us/entra/fundamentals/whats-new)

**Note:** some dates above (like the November SSPR change) are announcements of future changes — always confirm the current status in official documentation before acting in production.
