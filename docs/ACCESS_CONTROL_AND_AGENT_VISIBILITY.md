# Authentication, roles, and agent visibility

## Account types

### Organization Admin
- Has a real login identity.
- Can create and manage one organization and its settings.
- Can invite and manage Team Leaders.
- Can manage all teams and agent profiles in that organization.

### Team Leader / Supervisor
- Has a real login identity.
- Joins an organization through an invitation.
- Can access only teams assigned to that membership.
- Can manage agent profiles and performance information within permitted assigned teams.

### Agent
- Is an organization-managed profile, not a login User.
- Does not need an email address, password, Google account, or mandatory PIN.
- Can appear in team search, team profile views, and leaderboards according to organization visibility settings.
- Is not assigned an OrganizationMembership or AuthSession.

## Sign-in methods for Admins and Team Leaders
- Email and password.
- Continue with Google, including personal Google/Gmail accounts.
- Email addresses are normalized before lookup and must be unique.
- Google identity is linked by provider account ID; an email address alone is not treated as proof of Google identity.
- Email/password accounts must verify their email before privileged access is activated.
- Team Leaders join organizations by invitation; public registration must never grant access to an existing organization.

## Authorization rules
- Roles are attached to OrganizationMembership, not globally to a person's User identity.
- Admin access is limited to the organization in the active membership.
- Team Leader access is limited to explicitly assigned teams.
- Agent profiles are not login principals. Server-side services must validate organization and team relationships for every profile, metric, leaderboard, and search request.
- Never rely on frontend navigation or hidden buttons as an authorization boundary.
- Agent profile search is limited to the same team/supervisor scope.
- Community leaderboard participation is explicitly scoped to participating SKIMS organizations. It must expose only approved public leaderboard fields (display name, team label, rank, approved KPI summaries, and achievements), never contact details, employee IDs, private coaching notes, or disciplinary information.

## Password-free agent viewing: important boundary
A profile without a login identity cannot securely prove which person is viewing it on an unmanaged personal device. The initial no-credential experience can support a supervisor-managed/shared team display and team/community browsing. If an agent later needs a private individual dashboard from their own device, add an optional short-lived access session or PIN flow with attempt limits and lockouts. A four-digit PIN is optional, not a default requirement.

## Data model changes in this milestone
- AgentProfile belongs directly to an Organization and has a display name; it is no longer attached to a login membership.
- TeamMember links a Team to an AgentProfile.
- MembershipRole contains only ORGANIZATION_ADMIN and TEAM_LEADER.
- OAuthAccount stores a provider identity separately from email.
- EmailVerificationToken stores only a token hash and expiry.
- AuthInvitation stores a hashed, expiring invitation token and organization-scoped role.

## Not implemented by this document
This design does not yet implement login/register routes, Google OAuth verification, email delivery, session cookies, migrations, database provisioning, frontend auth screens, agent performance APIs, or leaderboard APIs. Those require separate implementation and validation steps.
