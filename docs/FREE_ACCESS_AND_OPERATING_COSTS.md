# Free Access and Operating Cost Policy

**Product:** Team Lead AI  
**Decision date:** 2026-12-05  
**Status:** Product direction approved

## 1. Free access for users

Team Lead AI is intended to be free to use for every organization and every supported role:

- Organization Admin
- Team Leader / Supervisor
- Agent

The product will not require subscriptions, per-seat licenses, or paid upgrades. Core capabilities will not be split into free and premium tiers.

## 2. No user-facing billing

The application should not introduce:
- Subscription checkout or recurring user charges
- Per-agent or per-team license fees
- Paid feature gates
- Mandatory payment details to create or use an organization workspace

If a future proposal conflicts with this commitment, it requires explicit product-owner review before implementation.

## 3. Operating costs are separate

Free access does not guarantee that the infrastructure costs nothing to operate. Hosting, database storage, email delivery, file storage, monitoring, and third-party AI APIs may have limits or charges.

Engineering decisions should:
1. Prefer free tiers and open-source options when they are reliable and appropriate.
2. Design for low resource usage and avoid unnecessary paid dependencies.
3. Make AI features cost-aware, with sensible usage limits and transparent fallback behavior that do not create a paid user tier.
4. Explain any unavoidable operating cost before provisioning a paid service.
5. Never create paid Render services, databases, or external subscriptions without the product owner's explicit approval.

## 4. Reliability and honest limitations

Free-tier services may sleep, impose quotas, or change their terms. The product must not promise uninterrupted availability until the chosen hosting and infrastructure can support that promise. If a free provider's limits become unsuitable, present alternatives and costs for approval rather than silently moving to paid infrastructure.

## 5. Privacy and security

Free access does not reduce security requirements. Organization isolation, role-based authorization, secure authentication, data minimization, and protection of customer and employee information remain mandatory.

## 6. Current implementation status

This document records the approved product direction; it does not mean billing code, hosting, database, authentication, or AI integrations have been implemented. Those features must be designed consistently with this policy.
