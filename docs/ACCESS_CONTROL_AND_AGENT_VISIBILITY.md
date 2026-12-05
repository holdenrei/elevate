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


## Agent portal entry and organization PIN
- The Agent Experience is entered through an organization-specific portal and a shared Organization PIN managed by that organization's Admin.
- Agents do not need individual PINs or traditional login accounts for the shared Agent Experience.
- The shared PIN is an organization-entry gate, not proof of an individual agent's identity. It must be rate-limited, stored as a secure hash, and protected by temporary lockouts after repeated failures. Admins can rotate it.
- After entry, agents can browse approved public agent profiles, individual performance scores, team leaderboards, and the participating SKIMS community leaderboard within the permitted visibility scope.
- Agent-facing views must not expose private coaching notes, private QA evaluation details, disciplinary records, contact information, employee identifiers, or other restricted fields.
- The Agent Portal PIN must not grant access to Admin or Team Leader routes or APIs.

## Public performance visibility
- Individual agent performance scores and approved performance summaries are visible to agents within the same organization, alongside agent profiles and leaderboards.
- This is an intentional transparency and healthy-competition feature, not a private supervisor-only metric.
- Private coaching records, internal QA notes/evaluation details, disciplinary records, and other sensitive employment information remain restricted to authorized Admins and Team Leaders.
- Community leaderboard data remains limited to approved display fields and participating SKIMS organizations.

## Role switching and access preview
- Admins can switch the interface into a Supervisor Access preview and an Agent Access preview without signing out of their real Admin account.
- In Supervisor preview, an Admin can select a Team Leader to inspect that supervisor's experience and assigned-team scope.
- Team Leaders can switch into Agent Access preview and select an agent profile from a team they are authorized to manage.
- "View as agent" means previewing the Agent Experience for a selected AgentProfile. AgentProfile remains an organization-managed profile, not a separate login account.
- The interface must clearly label preview mode and provide an obvious way to return to the user's real role.
- Previewing another role must never silently change the user's actual identity, organization membership, or permissions, and must never elevate privileges.
- Preview mode should be read-only against real operational records by default. Any interactive testing that changes data must use clearly identified demo/sandbox data, or an explicitly authorized audited action—not silently act as the selected supervisor or agent.
- All APIs continue enforcing the signed-in user's real server-side permissions. Hiding navigation items is not sufficient.
- Switching organizations or preview targets must not expose data outside the active organization or the selected supervisor's authorized team scope.

## Updated agent visibility summary
- Agents: approved agent profiles, individual performance scores, team and participating SKIMS community leaderboards, achievements/recognition, and their own permitted reminders.
- Team Leaders: private coaching and QA information, plus performance data for their assigned teams.
- Organization Admins: organization-wide management and oversight, including private coaching and QA information.
