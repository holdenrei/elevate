# Authentication and Access Model

**Product:** Team Lead AI  
**Decision date:** 2026-12-05  
**Status:** Approved product direction; implementation in progress

## 1. Account types

### Organization Admin
- Requires an authenticated account.
- May register using email/password or Google sign-in, including a personal email address.
- Has organization-wide permissions only within organizations where the user has an active Admin membership.
- Can create an organization and invite supervisors.

### Team Leader / Supervisor
- Requires an authenticated account.
- May use email/password or Google sign-in.
- Joins an existing organization through an invitation from an authorized Admin.
- Can access only teams assigned to that supervisor within that organization.

### Agent
- Is a managed agent profile, not a login identity.
- Does not need public registration, an email account, a password, or a PIN for the basic team directory and leaderboard experience.
- Is created and managed by an authorized Admin or Supervisor.
- Can appear in the directory and leaderboard using an approved display name and performance fields.

## 2. Agent browsing and visibility

- Agents can search and view profiles for agents who belong to the same team/supervisor group.
- Agents can view their team leaderboard.
- Agents can view the SKIMS community leaderboard only when their organization is a participating member of that community.
- Community leaderboard rows expose only approved fields such as display name, team or organization label where approved, rank, reporting period, published KPI values, and achievements.
- Private coaching notes, contact information, employee codes, disciplinary records, and supervisor-only notes must never be returned by public directory or leaderboard APIs.
- Directory and leaderboard visibility must be enforced by backend queries and response allowlists, not merely by hiding UI elements.

## 3. Optional PIN

A four-digit PIN is not required for basic agent browsing. It may be introduced later for a specific private or identity-sensitive workflow. If introduced, it must have attempt limits, temporary lockouts, secure hashing, and a clear recovery/reset process. A four-digit PIN must not be treated as strong standalone authentication for highly sensitive data.

## 4. Organization invitations

- Admins invite Team Leaders/Supervisors.
- Invitations are scoped to one organization and one role.
- Invitation tokens are high entropy, single-use, time-limited, and stored only as hashes.
- The accepting user must authenticate with the invited email address.
- Email domains (including Gmail) do not automatically grant organization access.
- A user may hold different roles in different organizations because roles belong to OrganizationMembership, not the global User identity.

## 5. Authentication requirements

- Email addresses are normalized before uniqueness checks.
- Passwords are stored using a modern password-hashing algorithm; never store plaintext passwords.
- Email/password registration requires email verification before activating the account.
- Google sign-in must validate provider-issued tokens, issuer, audience, expiry, and verified email claims. Link provider identities using provider + provider account ID rather than email alone.
- Sessions use random high-entropy tokens; only token hashes are stored in AuthSession.
- Session cookies must be HttpOnly, Secure in production, and SameSite appropriately configured.
- Implement expiry, revocation, rate limits, generic authentication errors, and CSRF protections where applicable.
- Secrets and OAuth credentials are environment configuration, never committed to Git.

## 6. Community leaderboard boundaries

A Community represents a shared leaderboard community such as SKIMS. Organizations join through CommunityOrganization. Cross-organization rankings must include only organizations that explicitly participate. Agent-level inclusion is controlled by the profile's community leaderboard visibility setting. Do not assume every organization in Team Lead AI belongs to the SKIMS community.

## 7. Current implementation limitations

This document records product and security requirements. It does not mean that authentication, email delivery, Google OAuth, database migrations, community leaderboard calculations, or public agent endpoints are already implemented. The Prisma schema is being updated to support the model; it must be validated and migrated before production use.
