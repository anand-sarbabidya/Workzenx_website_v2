# WorkzenX Exception and Recovery Flows

Each exception explains what triggers it, what the user sees, what is prevented, who resolves it, how to recover, and where the journey resumes.

Related documents: [MASTER_END_TO_END_ONBOARDING_FLOW](MASTER_END_TO_END_ONBOARDING_FLOW.md) · [ACTOR_WISE_ONBOARDING_FLOWS](ACTOR_WISE_ONBOARDING_FLOWS.md) · [BUSINESS_CONFIGURATION_FLOWS](BUSINESS_CONFIGURATION_FLOWS.md) · [ONBOARDING_FLOW_DIAGRAMS](ONBOARDING_FLOW_DIAGRAMS.md) · [Interactive guide](WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](ONBOARDING_COVERAGE_AND_GAPS.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a transfer of responsibility. **[BLOCKED]** marks a transition the current application cannot complete. **[INTENDED, NOT CURRENTLY VERIFIED]** marks a continuation taken from the requirements. **[OUTSIDE SIMULATION]** marks behavior deliberately excluded. Verification status and known issues are in the collapsible technical notes.

<a id="index"></a>
## Workflow index

### Recovery workflows

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [RC-01](#rc-01) | Recover an expired or revoked first-administrator invitation | Recovery | Implemented and runtime-verified |
| [RC-02](#rc-02) | Recover an expired, revoked, or cancelled operational invitation | Recovery | Implemented and runtime-verified |
| [RC-03](#rc-03) | Restore a suspended tenant | Recovery | Implemented and runtime-verified |
| [RC-04](#rc-04) | Resolve a configuration exception | Recovery | Implemented and runtime-verified |
| [RC-05](#rc-05) | Fix a failed readiness check | Recovery | Implemented and runtime-verified |
| [RC-06](#rc-06) | Obtain a missing entitlement | Recovery | Partially implemented |
| [RC-07](#rc-07) | Resume interrupted onboarding | Recovery | Implemented and runtime-verified |
| [RC-08](#rc-08) | Restore operational access after a permission change | Recovery | Implemented and runtime-verified |
| [RC-09](#rc-09) | End a session and sign in again | Recovery | Blocked or incomplete |
| [RC-10](#rc-10) | Restore a suspended operational account | Recovery | Blocked or incomplete |

### Session

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-01](#ex-01) | Interrupted onboarding | Recovery | Implemented and runtime-verified |
| [EX-56](#ex-56) | Business switching with unsaved edits | Alternative | Implemented but not runtime-verified |
| [EX-57](#ex-57) | Sign-out and subsequent login | Exception | Blocked or incomplete |
| [EX-58](#ex-58) | Returning user | Alternative | Partially implemented |

### Platform

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-02](#ex-02) | Catalog module cannot be published | Exception | Implemented but not runtime-verified |
| [EX-03](#ex-03) | Missing required registration information | Exception | Implemented but not runtime-verified |
| [EX-04](#ex-04) | Duplicate customer | Exception | Implemented and runtime-verified |
| [EX-05](#ex-05) | Missing entitlement or shared services at registration | Exception | Implemented and runtime-verified |
| [EX-06](#ex-06) | Entitlement recording fails | Exception | Implemented and runtime-verified |
| [EX-11](#ex-11) | Tenant activation before acceptance | Exception | Implemented and runtime-verified |
| [EX-14](#ex-14) | Suspended or inactive tenant | Exception | Implemented and runtime-verified |
| [EX-59](#ex-59) | Entitlement withdrawal unavailable | Exception | Blocked or incomplete |

### Invitation

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-07](#ex-07) | Invalid or already used invitation | Exception | Implemented and runtime-verified |
| [EX-08](#ex-08) | Expired invitation | Exception | Implemented and runtime-verified |
| [EX-09](#ex-09) | Revoked or cancelled invitation | Exception | Implemented and runtime-verified |
| [EX-10](#ex-10) | Mismatched demo credentials | Exception | Implemented but not runtime-verified |
| [EX-44](#ex-44) | Invitation before workspace activation | Exception | Implemented and runtime-verified |
| [EX-45](#ex-45) | Duplicate or incomplete operational user | Exception | Implemented but not runtime-verified |
| [EX-46](#ex-46) | Invalid invitation role or scope | Exception | Implemented but not runtime-verified |
| [EX-47](#ex-47) | Inactive employee accepts invitation | Exception | Implemented but not runtime-verified |

### Authentication

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-12](#ex-12) | Invalid login | Exception | Implemented and runtime-verified |

### Company

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-13](#ex-13) | Company setup before tenant activation | Exception | Implemented and runtime-verified |
| [EX-15](#ex-15) | Business before company profile | Exception | Implemented but not runtime-verified |
| [EX-16](#ex-16) | Duplicate business name | Exception | Implemented but not runtime-verified |
| [EX-17](#ex-17) | Site cannot be created | Exception | Implemented but not runtime-verified |
| [EX-18](#ex-18) | Invalid location parent | Exception | Implemented and runtime-verified |

### Workspace

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-19](#ex-19) | Existing draft replacement | Exception | Implemented and runtime-verified |
| [EX-20](#ex-20) | Active workspace cannot be replaced | Exception | Implemented but not runtime-verified |
| [EX-21](#ex-21) | Missing entitlement | Exception | Implemented and runtime-verified |
| [EX-22](#ex-22) | Locked mandatory dependency | Exception | Implemented and runtime-verified |
| [EX-23](#ex-23) | Missing mandatory dependency in the draft | Exception | Implemented and runtime-verified |
| [EX-24](#ex-24) | Stale draft | Exception | Implemented and runtime-verified |
| [EX-25](#ex-25) | Module activation blocked | Exception | Implemented and runtime-verified |
| [EX-26](#ex-26) | Submodule before parent module | Exception | Implemented but not runtime-verified |
| [EX-60](#ex-60) | Module deactivation with active dependents | Exception | Implemented but not runtime-verified |

### Roles

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-27](#ex-27) | Permission for an inactive module | Exception | Implemented and runtime-verified |
| [EX-28](#ex-28) | Missing scope target | Exception | Implemented but not runtime-verified |

### Attendance

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-29](#ex-29) | Attendance setup without grant | Exception | Implemented but not runtime-verified |
| [EX-30](#ex-30) | Attendance policy refused | Exception | Implemented but not runtime-verified |
| [EX-53](#ex-53) | Inactive module or submodule | Exception | Implemented and runtime-verified |
| [EX-54](#ex-54) | Invalid clock action | Exception | Implemented but not runtime-verified |
| [EX-61](#ex-61) | Offline clock action | Recovery | Implemented and runtime-verified |

### People

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-31](#ex-31) | Duplicate employee identifier | Exception | Implemented but not runtime-verified |
| [EX-41](#ex-41) | Ineligible housekeeping person | Exception | Implemented and runtime-verified |

### Hotel

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-32](#ex-32) | Property setup without permission or module | Exception | Implemented and runtime-verified |
| [EX-33](#ex-33) | Invalid property | Exception | Implemented and runtime-verified |
| [EX-34](#ex-34) | Duplicate hotel configuration code | Exception | Implemented and runtime-verified |
| [EX-35](#ex-35) | Invalid capacity | Exception | Implemented and runtime-verified |
| [EX-36](#ex-36) | Rate plan activation refused | Exception | Implemented and runtime-verified |
| [EX-37](#ex-37) | Package on a draft rate plan | Exception | Implemented and runtime-verified |
| [EX-38](#ex-38) | Rejected sell limit and configuration exception | Recovery | Implemented and runtime-verified |
| [EX-39](#ex-39) | Incomplete policy | Exception | Implemented and runtime-verified |
| [EX-40](#ex-40) | Invalid housekeeping checklist | Exception | Implemented and runtime-verified |

### Readiness

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-42](#ex-42) | Incomplete workspace readiness | Recovery | Implemented and runtime-verified |
| [EX-43](#ex-43) | Stale readiness | Exception | Blocked or incomplete |

### Access

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-48](#ex-48) | Pending role assignment | Exception | Implemented and runtime-verified |
| [EX-49](#ex-49) | Role assignment before acceptance | Exception | Implemented but not runtime-verified |
| [EX-50](#ex-50) | Suspended account | Exception | Partially implemented |
| [EX-51](#ex-51) | Missing business membership | Exception | Implemented and runtime-verified |
| [EX-52](#ex-52) | Insufficient permissions | Exception | Implemented and runtime-verified |
| [EX-55](#ex-55) | Inactive workspace | Exception | Implemented but not runtime-verified |

### General

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-62](#ex-62) | Concurrent record change | Recovery | Implemented but not runtime-verified |

## Recovery workflows

<a id="rc-01"></a>
### RC-01 Recover an expired or revoked first-administrator invitation

**Actor:** Platform Superadmin · **Route:** `/m/tenants/:id` · **Workflow type:** Recovery

Open Tenant / company provisioning and select the tenant  
-> Click Resend invitation  
-> The message Invitation resent appears  
-> **[HANDOFF]** The first administrator opens the new invitation from Simulated invitation inbox  
-> Resume [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04)  

Related exceptions: [EX-08](#ex-08), [EX-09](#ex-09)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts; src/test/batch19-invitations.test.ts
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts

</details>

<a id="rc-02"></a>
### RC-02 Recover an expired, revoked, or cancelled operational invitation

**Actor:** First Customer Administrator · **Route:** `/users/operational` · **Workflow type:** Recovery

Open Operational users  
-> For an expired or revoked account, click Resend  
-> For a cancelled account, click Send invitation  
-> **[HANDOFF]** The employee opens the new link  
-> Resume [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)  

Related exceptions: [EX-08](#ex-08), [EX-09](#ex-09)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/batch19-invitations.test.ts
- **Source files:** src/pages/AccessPages.tsx; src/store/invitations.ts
- **Known issues:** [LIM-11](#lim-11)

</details>

<details><summary>LIM-11 — Resending an open operational invitation leaves the previous link usable</summary>

- **Current implemented behavior:** Resend on an Invited operational account creates a new invitation without closing the earlier INVITED invitation. Acceptance checks the invitation token and the account state, so the earlier link can still be accepted.
- **Expected functional behavior:** The success message states that the previous link no longer applies after the new token is stored.
- **Known defect or limitation:** Two valid links can exist for the same account.
- **Recommended correction:** Close the earlier invitation when a new one is issued.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts resendOperationalInvite

</details>

<a id="rc-03"></a>
### RC-03 Restore a suspended tenant

**Actor:** Platform Superadmin · **Route:** `/m/tenants/:id` · **Workflow type:** Recovery

Open the suspended tenant  
-> Click Restore  
-> The message Tenant restored appears  
-> **[HANDOFF]** The first administrator signs in again  
-> Resume [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06)  

Related exceptions: [EX-14](#ex-14)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-25; ROLE-X07
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts

</details>

<a id="rc-04"></a>
### RC-04 Resolve a configuration exception

**Actor:** Hotel Configuration Administrator · **Route:** `/hotel/exceptions` · **Workflow type:** Recovery

Select Configuration exceptions  
-> Click Open related setting  
-> Save a valid value  
-> Return to Configuration exceptions, click Resolve, and confirm  
-> Resume [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30)  

Related exceptions: [EX-38](#ex-38)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/commercial.test.ts
- **Source files:** src/pages/CommercialPages.tsx; src/store/commercial.ts

</details>

<a id="rc-05"></a>
### RC-05 Fix a failed readiness check

**Actor:** First Customer Administrator · **Route:** `/readiness` · **Workflow type:** Recovery

Open Readiness and click Failed only  
-> Click Fix &lt;check&gt; or Open record  
-> Correct the record and save  
-> Return to Readiness and click Recheck  
-> Resume [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30)  

Related exceptions: [EX-42](#ex-42)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/readiness.test.ts
- **Source files:** src/pages/ReadinessCenter.tsx
- **Known issues:** [LIM-17](#lim-17)

</details>

<details><summary>LIM-17 — Setup links point to pages the first administrator cannot open</summary>

- **Current implemented behavior:** Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- **Expected functional behavior:** A fix link opens the screen where the responsible actor can correct the condition.
- **Known defect or limitation:** Some recovery links end in a refusal.
- **Recommended correction:** Point each fix link to a page the current actor can use, or name the responsible actor.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/readiness.ts

</details>

<a id="rc-06"></a>
### RC-06 Obtain a missing entitlement

**Actor:** First Customer Administrator · **Route:** `/businesses/:id/builder` · **Workflow type:** Recovery

Note the module named by Request access or the activation blocker  
-> **[HANDOFF]** Ask the Platform Superadmin to grant the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39))  
-> Return to Solution builder and include the module  
-> Save draft and activate the module  
-> Resume [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)  

Related exceptions: [EX-21](#ex-21)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario F
- **Source files:** src/pages/SolutionPages.tsx; src/store/onboarding.ts
- **Known issues:** [BUG-016](#bug-016)

</details>

<details><summary>BUG-016 — Tenant entitlements</summary>

- **Current implemented behavior:** The page said Module entitled. It is not active. ENT-2002 still omitted MOD-029. The earlier MOD-031 grant receipt gained MOD-029.
- **Expected functional behavior:** The recorded entitlement keeps the earlier modules and adds MOD-029. The module stays inactive.
- **Known defect or limitation:** A later entitlement change can report success without updating the recorded entitlement.
- **Recommended correction:** Update the RECORDED entitlement and keep grant receipts unchanged.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-016](#bug-016) (High, P1)

</details>

<a id="rc-07"></a>
### RC-07 Resume interrupted onboarding

**Actor:** First Customer Administrator · **Route:** `/businesses/:id/setup` · **Workflow type:** Recovery

Reopen the application  
-> Sign in again if the session was cleared  
-> Select the business in Switch business  
-> Open Configure workspace and click Resume draft  
-> Continue from the last saved stage  

Related exceptions: [EX-01](#ex-01)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-56; src/test/workspace.test.ts
- **Source files:** src/store/db.ts; src/pages/SolutionPages.tsx
- **Known issues:** [LIM-36](#lim-36)

</details>

<details><summary>LIM-36 — Business context is lost when another user signs in</summary>

- **Current implemented behavior:** Only one business selection is stored. After another user selects a business, a returning administrator with several businesses has No business selected.
- **Expected functional behavior:** Business context is shown after sign-in when membership exists (SCR-A06).
- **Known defect or limitation:** The returning administrator must select a business again.
- **Recommended correction:** Store business selection per user.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/context.ts

</details>

<a id="rc-08"></a>
### RC-08 Restore operational access after a permission change

**Actor:** First Customer Administrator · **Route:** `/m/roles` · **Workflow type:** Recovery

Open Roles & permissions  
-> Select the role in Edit role  
-> Add the missing permission  
-> Click Save role and Save  
-> Check Preview as user  
-> **[HANDOFF]** The employee retries the action  
-> Resume the refused page  

Related exceptions: [EX-52](#ex-52)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/activation.test.ts; ROLE-X06
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts

</details>

<a id="rc-09"></a>
### RC-09 End a session and sign in again

**Actor:** Any signed-in user · **Route:** `/sign-in` · **Workflow type:** Recovery

**[BLOCKED]** No Sign out control exists ([BUG-006](#bug-006))  
-> Currently, choose another Actor to clear the session, or open Demo tools → Sign in to replace it  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** A Sign out control clears the session and returns to Sign in  
-> Sign in again and resume [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)  

Related exceptions: [EX-57](#ex-57)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WF-57
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx
- **Known issues:** [BUG-006](#bug-006), [BUG-010](#bug-010)

</details>

<details><summary>BUG-006 — Application shell and first-administrator session</summary>

- **Current implemented behavior:** No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.
- **Expected functional behavior:** The signed-in user can end the session and return to sign-in.
- **Known defect or limitation:** A signed-in administrator cannot complete session management from the interface.
- **Recommended correction:** Add a sign-out action that clears the stored session and returns to sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-006](#bug-006) (Medium, P2)

</details>

<details><summary>BUG-010 — Application shell</summary>

- **Current implemented behavior:** The page showed the Company Admin demonstration persona.
- **Expected functional behavior:** The invalid session is refused and the demonstration persona is not restored as the signed-in user.
- **Known defect or limitation:** An invalid authenticated session falls back to a demonstration persona.
- **Recommended correction:** Clear the invalid session and require sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-010](#bug-010) (High, P1)

</details>

<a id="rc-10"></a>
### RC-10 Restore a suspended operational account

**Actor:** First Customer Administrator · **Route:** `/users/operational` · **Workflow type:** Recovery

Open Operational users  
-> Click Restore on the suspended user  
-> **[BLOCKED]** The first administrator lacks core.user.manage, so Restore is refused ([LIM-06](#lim-06))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The tenant administrator restores the account (SCR-A15)  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Resume [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)  

Related exceptions: [EX-50](#ex-50)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection
- **Source files:** src/store/invitations.ts
- **Known issues:** [LIM-06](#lim-06)

</details>

<details><summary>LIM-06 — First administrator cannot suspend or restore operational users</summary>

- **Current implemented behavior:** Suspend and Restore on Operational users require core.user.manage. The first administrator holds only core.user.create, so both actions are refused.
- **Expected functional behavior:** SCR-A15 lists Suspend and Restore as user-administration actions for the tenant administrator.
- **Known defect or limitation:** A newly onboarded tenant cannot suspend an operational account from its own administration.
- **Recommended correction:** Grant the first administrator the user-management permission required for suspend and restore, or align the check with the bootstrap grant.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

## Session exceptions

<a id="ex-01"></a>
### EX-01 Interrupted onboarding

Workflow type: Recovery · Stages: [ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01)

**Trigger:** The user closes or reloads the browser during setup.  
-> **User sees:** Saved records and the stored session are restored. Unsaved form entries are lost.  
-> **Prevented:** Nothing is prevented.  
-> **Resolved by:** The same user  
-> **Recovery:** Reopen the application. Use Resume draft on Workspace setup to return to the saved builder step.  
-> **Resumes at:** The last saved stage

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-56; src/test/onboarding.test.ts; src/test/workspace.test.ts
- **Source files:** src/store/db.ts; src/pages/SolutionPages.tsx

</details>

<a id="ex-56"></a>
### EX-56 Business switching with unsaved edits

Workflow type: Alternative · Stages: [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)

**Trigger:** The user switches business while a form has unsaved changes.  
-> **User sees:** Discard unsaved edits? with Discard and switch and Keep editing.  
-> **Prevented:** Switching until a choice is made.  
-> **Resolved by:** The same user  
-> **Recovery:** Keep editing to save first, or Discard and switch.  
-> **Resumes at:** [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/components/BusinessSwitcher.tsx

</details>

<a id="ex-57"></a>
### EX-57 Sign-out and subsequent login

Workflow type: Exception · Stages: [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)

**Trigger:** The user wants to end the session.  
-> **User sees:** No Sign out control is available.  
-> **Prevented:** A dedicated sign-out.  
-> **Resolved by:** The same user  
-> **Recovery:** Currently, choosing another Actor clears the session, and Demo tools → Sign in replaces it. Intended: a Sign out control clears the session and returns to Sign in.  
-> **Resumes at:** Sign in

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WF-57
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx
- **Known issues:** [BUG-006](#bug-006), [BUG-010](#bug-010)

</details>

<details><summary>BUG-006 — Application shell and first-administrator session</summary>

- **Current implemented behavior:** No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.
- **Expected functional behavior:** The signed-in user can end the session and return to sign-in.
- **Known defect or limitation:** A signed-in administrator cannot complete session management from the interface.
- **Recommended correction:** Add a sign-out action that clears the stored session and returns to sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-006](#bug-006) (Medium, P2)

</details>

<details><summary>BUG-010 — Application shell</summary>

- **Current implemented behavior:** The page showed the Company Admin demonstration persona.
- **Expected functional behavior:** The invalid session is refused and the demonstration persona is not restored as the signed-in user.
- **Known defect or limitation:** An invalid authenticated session falls back to a demonstration persona.
- **Recommended correction:** Clear the invalid session and require sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-010](#bug-010) (High, P1)

</details>

<a id="ex-58"></a>
### EX-58 Returning user

Workflow type: Alternative · Stages: [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)

**Trigger:** An existing user signs in again.  
-> **User sees:** The first administrator sees /onboarding/ready. An operational user follows the operational landing rule.  
-> **Prevented:** Nothing is prevented.  
-> **Resolved by:** The same user  
-> **Recovery:** Use the sidebar or Home to continue.  
-> **Resumes at:** [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario A
- **Source files:** src/pages/OnboardingPages.tsx
- **Known issues:** [BUG-012](#bug-012), [LIM-02](#lim-02)

</details>

<details><summary>BUG-012 — Sign in</summary>

- **Current implemented behavior:** Sign-in always navigated to /onboarding/ready.
- **Expected functional behavior:** The administrator returns to the company workspace.
- **Known defect or limitation:** A returning administrator is sent back to the onboarding completion page.
- **Recommended correction:** Send a returning administrator to the company dashboard or company setup.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-012](#bug-012) (Medium, P2)

</details>

<details><summary>LIM-02 — Operational sign-in always opens the reservation workspace</summary>

- **Current implemented behavior:** After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- **Expected functional behavior:** An attendance employee lands on My Day after business context is resolved (SCR-A05, SCR-A06, SCR-A16).
- **Known defect or limitation:** Non-reservation operational users begin their session on a forbidden page.
- **Recommended correction:** Choose the landing page from the user's effective permissions, defaulting to the user's home dashboard.
- **Reference:** Audit Pass 2 operational finding F-01 (no separate bug identifier); src/pages/OnboardingPages.tsx

</details>

## Platform exceptions

<a id="ex-02"></a>
### EX-02 Catalog module cannot be published

Workflow type: Exception · Stages: [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02)

**Trigger:** The module is already published or changed since it was opened.  
-> **User sees:** Only a draft module can be published. or This module changed since you opened it. Refresh and try again.  
-> **Prevented:** Publication.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** Refresh the catalog and preview the module again.  
-> **Resumes at:** [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/onboarding.ts

</details>

<a id="ex-03"></a>
### EX-03 Missing required registration information

Workflow type: Exception · Stages: [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03)

**Trigger:** Customer name, Primary contact, or First administrator email is empty or invalid.  
-> **User sees:** A field validation message on Customer details.  
-> **Prevented:** Moving to Entitlements.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** Complete the highlighted field and click Continue.  
-> **Resumes at:** [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Customer details

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts

</details>

<a id="ex-04"></a>
### EX-04 Duplicate customer

Workflow type: Exception · Stages: [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03)

**Trigger:** A tenant with the same customer name already exists.  
-> **User sees:** A customer with this name is already registered.  
-> **Prevented:** Creation of a second tenant.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** Open the existing tenant from Tenant portfolio, or click Edit beside Customer and change the name.  
-> **Resumes at:** [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) or tenant detail

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts
- **Source files:** src/store/onboarding.ts

</details>

<a id="ex-05"></a>
### EX-05 Missing entitlement or shared services at registration

Workflow type: Exception · Stages: [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03)

**Trigger:** No module is selected, or a hotel or attendance module is selected without all six shared services.  
-> **User sees:** Please correct the highlighted fields. on Review. For hotel modules, Entitlements also shows Missing prerequisites.  
-> **Prevented:** Registration.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** Click Edit beside Modules, add the missing modules and shared services, and register again.  
-> **Resumes at:** [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Entitlements

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** Configuration scenario A
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** [BUG-015](#bug-015)

</details>

<details><summary>BUG-015 — Register customer</summary>

- **Current implemented behavior:** The review said shared services were included where required. Registration stayed on the review step with only the generic message Please correct the highlighted fields.
- **Expected functional behavior:** The review names the missing shared services, and a refusal names those fields.
- **Known defect or limitation:** An attendance registration can be refused without naming MOD-052 and MOD-053.
- **Recommended correction:** Use the same shared-service rule on the review step and show the returned field errors.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-015](#bug-015) (Medium, P2)

</details>

<a id="ex-06"></a>
### EX-06 Entitlement recording fails

Workflow type: Exception · Stages: [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03)

**Trigger:** The entitlement cannot be recorded during registration.  
-> **User sees:** The entitlement could not be recorded. No tenant or invitation was kept.  
-> **Prevented:** Tenant creation.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** Retry Register customer.  
-> **Resumes at:** [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Review

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts
- **Source files:** src/store/onboarding.ts

</details>

<a id="ex-11"></a>
### EX-11 Tenant activation before acceptance

Workflow type: Exception · Stages: [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05)

**Trigger:** The first administrator has not accepted the invitation.  
-> **User sees:** Activate tenant is hidden. The banner says Wait for the first administrator to accept the invitation.  
-> **Prevented:** Tenant activation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** The first administrator accepts the invitation.  
-> **Resumes at:** [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts

</details>

<a id="ex-14"></a>
### EX-14 Suspended or inactive tenant

Workflow type: Exception · Stages: [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05), [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06)

**Trigger:** The Platform Superadmin suspends the tenant with a reason.  
-> **User sees:** First-administrator sign-in fails. An operational clock command shows The tenant is not Active.  
-> **Prevented:** Administrator sign-in, company and business setup, and operational commands.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** Click Restore on tenant detail.  
-> **Resumes at:** Sign in

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-25; ROLE-X07
- **Source files:** src/store/onboarding.ts; src/store/eligibility.ts
- **Known issues:** [LIM-12](#lim-12)

</details>

<details><summary>LIM-12 — Operational sign-in does not check tenant status</summary>

- **Current implemented behavior:** Operational sign-in checks only account state and credential. A user of a suspended tenant can open a session. Clock commands are still refused with TENANT_INACTIVE.
- **Expected functional behavior:** Every operation checks tenant state (Tranche A section 5). Suspension stops new operational commands (SCR-A02).
- **Known defect or limitation:** Session entry and command enforcement disagree for a suspended tenant.
- **Recommended correction:** Refuse operational sign-in while the tenant is suspended or retired.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts, src/store/eligibility.ts

</details>

<a id="ex-59"></a>
### EX-59 Entitlement withdrawal unavailable

Workflow type: Exception · Stages: [ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)

**Trigger:** Withdraw selected module is clicked.  
-> **User sees:** Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.  
-> **Prevented:** Withdrawal.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** No current recovery. Intended behavior is described in SCR-A03.  
-> **Resumes at:** Tenant detail

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection
- **Source files:** src/store/onboarding.ts
- **Known issues:** [LIM-08](#lim-08)

</details>

<details><summary>LIM-08 — Entitlement withdrawal is unavailable</summary>

- **Current implemented behavior:** Withdraw selected module always returns Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.
- **Expected functional behavior:** Withdraw stops new selection and new activation and keeps history (SCR-A03). Whether an active module is also deactivated remains Open.
- **Known defect or limitation:** A recorded entitlement cannot be reduced.
- **Recommended correction:** Implement withdrawal once the dependent-module decision is made.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/onboarding.ts

</details>

## Invitation exceptions

<a id="ex-07"></a>
### EX-07 Invalid or already used invitation

Workflow type: Exception · Stages: [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04), [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

**Trigger:** The invitation token is unknown, replaced, or already consumed.  
-> **User sees:** This invitation link is not valid. or This invitation cannot be accepted.  
-> **Prevented:** Acceptance.  
-> **Resolved by:** The issuing administrator  
-> **Recovery:** If the account is already active, sign in. Otherwise the administrator resends the invitation.  
-> **Resumes at:** Sign in or the new invitation link

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts
- **Source files:** src/store/onboarding.ts; src/store/invitations.ts

</details>

<a id="ex-08"></a>
### EX-08 Expired invitation

Workflow type: Exception · Stages: [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04), [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

**Trigger:** The first-administrator invitation passes its 72-hour demonstration expiry, or Apply expiry fixture is used.  
-> **User sees:** This invitation has expired. The platform administrator can resend it. Operational: This invitation has expired. The administrator can resend it.  
-> **Prevented:** Acceptance.  
-> **Resolved by:** Platform Superadmin for the first administrator; First Customer Administrator for operational users  
-> **Recovery:** Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.  
-> **Resumes at:** [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) or [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts; src/test/batch19-invitations.test.ts
- **Source files:** src/store/onboarding.ts; src/store/invitations.ts
- **Known issues:** [LIM-28](#lim-28)

</details>

<details><summary>LIM-28 — Operational invitation has no timed expiry</summary>

- **Current implemented behavior:** Operational invitations expire only through Apply expiry fixture. First-administrator invitations use a 72-hour demonstration expiry.
- **Expected functional behavior:** Invitation expiry duration remains Open under PX-DEC-001.
- **Known defect or limitation:** Operational invitations do not expire on their own.
- **Recommended correction:** Apply the agreed expiry policy to both invitation kinds.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<a id="ex-09"></a>
### EX-09 Revoked or cancelled invitation

Workflow type: Exception · Stages: [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04), [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

**Trigger:** The administrator clicks Revoke invitation or Cancel invitation.  
-> **User sees:** This invitation was revoked. or This invitation was cancelled.  
-> **Prevented:** Acceptance of the old link.  
-> **Resolved by:** The issuing administrator  
-> **Recovery:** Resend the invitation, or after cancellation click Send invitation again.  
-> **Resumes at:** [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) or [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/batch19-invitations.test.ts
- **Source files:** src/store/onboarding.ts; src/store/invitations.ts

</details>

<a id="ex-10"></a>
### EX-10 Mismatched demo credentials

Workflow type: Exception · Stages: [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04), [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

**Trigger:** Demo credential and Confirm demo credential differ.  
-> **User sees:** The demo credentials do not match. or The passwords do not match. The form is replaced by the error.  
-> **Prevented:** Acceptance.  
-> **Resolved by:** The invited person  
-> **Recovery:** Reload the invitation link and enter matching credentials.  
-> **Resumes at:** [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) or [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/OnboardingPages.tsx
- **Known issues:** [LIM-10](#lim-10)

</details>

<details><summary>LIM-10 — Invitation acceptance errors replace the form</summary>

- **Current implemented behavior:** If the two demo credentials differ, the acceptance form is replaced by an error alert. The user must reload the invitation link.
- **Expected functional behavior:** A validation error keeps the entered values so the user can correct them (Tranche A shared screen rules).
- **Known defect or limitation:** A simple mismatch interrupts acceptance.
- **Recommended correction:** Show the mismatch beside the field and keep the form open.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx

</details>

<a id="ex-44"></a>
### EX-44 Invitation before workspace activation

Workflow type: Exception · Stages: [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

**Trigger:** Send invitation is clicked before the workspace is ACTIVE.  
-> **User sees:** Invite a person after the workspace is Active.  
-> **Prevented:** Sending the invitation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Complete readiness and activate the workspace.  
-> **Resumes at:** [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/readiness.test.ts
- **Source files:** src/store/invitations.ts

</details>

<a id="ex-45"></a>
### EX-45 Duplicate or incomplete operational user

Workflow type: Exception · Stages: [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

**Trigger:** The email is already used or no employee exists.  
-> **User sees:** That email is already used in this tenant. or Save an employee before creating the account.  
-> **Prevented:** Account creation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Use another email or register the employee first.  
-> **Resumes at:** [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/invitations.ts; src/pages/AccessPages.tsx

</details>

<a id="ex-46"></a>
### EX-46 Invalid invitation role or scope

Workflow type: Exception · Stages: [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

**Trigger:** SYSTEM scope is chosen, SITE has no site, or the role belongs to another business.  
-> **User sees:** SYSTEM cannot be placed on an invitation., SITE scope must name a site in this business., or Choose a role saved for this business.  
-> **Prevented:** Sending the invitation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Choose a role and scope target from this business.  
-> **Resumes at:** [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/invitations.ts

</details>

<a id="ex-47"></a>
### EX-47 Inactive employee accepts invitation

Workflow type: Exception · Stages: [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

**Trigger:** The linked employee is not ACTIVE.  
-> **User sees:** An inactive employee cannot accept a new invitation.  
-> **Prevented:** Acceptance.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate the employee on People and reopen the invitation.  
-> **Resumes at:** [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/invitations.ts
- **Known issues:** [LIM-01](#lim-01)

</details>

<details><summary>LIM-01 — Attendance minimum employee is stored as Pending</summary>

- **Current implemented behavior:** Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee.
- **Expected functional behavior:** Save employee creates an Active minimum employee that satisfies readiness and can later accept an invitation (SCR-A13, WT-A01 step 24).
- **Known defect or limitation:** The Minimum employee readiness check stays failed, so an attendance-only workspace cannot be marked ready. An invitation for that employee would also be refused at acceptance.
- **Recommended correction:** Store the minimum attendance employee as ACTIVE, or give the attendance administrator an activation action on Attendance setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/api.ts buildRecord

</details>

## Authentication exceptions

<a id="ex-12"></a>
### EX-12 Invalid login

Workflow type: Exception · Stages: [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06), [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)

**Trigger:** Wrong email or credential, or the account is not ACTIVE.  
-> **User sees:** Sign-in failed. Check the email and credential and try again.  
-> **Prevented:** Session creation.  
-> **Resolved by:** The user, or the administrator if the account is not active  
-> **Recovery:** Re-enter the credentials. Accept a pending invitation first. There is no password recovery.  
-> **Resumes at:** Sign in

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/onboarding.test.ts
- **Source files:** src/pages/OnboardingPages.tsx

</details>

## Company exceptions

<a id="ex-13"></a>
### EX-13 Company setup before tenant activation

Workflow type: Exception · Stages: [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07)

**Trigger:** The first administrator opens Company setup while the tenant is PROVISIONING.  
-> **User sees:** Tenant is not Active. Save company is disabled.  
-> **Prevented:** Saving the company profile.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** The Platform Superadmin activates the tenant.  
-> **Resumes at:** [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-06
- **Source files:** src/pages/OrganizationPages.tsx

</details>

<a id="ex-15"></a>
### EX-15 Business before company profile

Workflow type: Exception · Stages: [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08)

**Trigger:** Save business is clicked before the company profile exists.  
-> **User sees:** Save the company profile before creating a business.  
-> **Prevented:** Business creation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Save the company profile.  
-> **Resumes at:** [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/organization.ts

</details>

<a id="ex-16"></a>
### EX-16 Duplicate business name

Workflow type: Exception · Stages: [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08)

**Trigger:** The business name already exists in the tenant.  
-> **User sees:** A business with this name already exists in this tenant.  
-> **Prevented:** Creation of a duplicate business.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Open the existing business or enter another name.  
-> **Resumes at:** [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/organization.ts

</details>

<a id="ex-17"></a>
### EX-17 Site cannot be created

Workflow type: Exception · Stages: [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09)

**Trigger:** Organization structure is off or the site code is already used in the business.  
-> **User sees:** Turn on organization structure before creating a site. or Site code must be unique in this business.  
-> **Prevented:** Site creation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Enable organization structure in Company setup or choose another site code.  
-> **Resumes at:** [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/api.ts

</details>

<a id="ex-18"></a>
### EX-18 Invalid location parent

Workflow type: Exception · Stages: [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09), [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19)

**Trigger:** A floor has no parent building, the parent is on another site, or the parent creates a cycle.  
-> **User sees:** A floor needs a parent building on this site. or a parent error.  
-> **Prevented:** Saving the location.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Create the building first and select a valid parent on the same site.  
-> **Resumes at:** [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) or [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/isolation.test.ts
- **Source files:** src/store/organization.ts

</details>

## Workspace exceptions

<a id="ex-19"></a>
### EX-19 Existing draft replacement

Workflow type: Exception · Stages: [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10)

**Trigger:** Apply template or Start blank is clicked while a draft exists.  
-> **User sees:** A Replace draft? confirmation listing affected selections.  
-> **Prevented:** Silent replacement of the draft.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Confirm to replace, or cancel and use Resume draft.  
-> **Resumes at:** [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** Configuration scenario E
- **Source files:** src/pages/SolutionPages.tsx

</details>

<a id="ex-20"></a>
### EX-20 Active workspace cannot be replaced

Workflow type: Exception · Stages: [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10)

**Trigger:** Workspace setup is opened for an ACTIVE workspace.  
-> **User sees:** Active workspace notice. Start blank and Apply template are disabled.  
-> **Prevented:** Replacing the active configuration.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Click Open proposed changes and edit the draft in Solution builder.  
-> **Resumes at:** [BZ-08](BUSINESS_CONFIGURATION_FLOWS.md#bz-08)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/SolutionPages.tsx

</details>

<a id="ex-21"></a>
### EX-21 Missing entitlement

Workflow type: Exception · Stages: [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11), [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12), [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13), [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

**Trigger:** A system or module is not in the tenant entitlement.  
-> **User sees:** The system is disabled, or Request access and &lt;module&gt; is not entitled. Ask the platform administrator.  
-> **Prevented:** Selecting the system or activating the module.  
-> **Resolved by:** Platform Superadmin  
-> **Recovery:** The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.  
-> **Resumes at:** [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) or [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** Configuration scenario F
- **Source files:** src/pages/SolutionPages.tsx; src/store/activation.ts

</details>

<a id="ex-22"></a>
### EX-22 Locked mandatory dependency

Workflow type: Exception · Stages: [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12)

**Trigger:** The administrator tries to remove a shared service required by a selected module.  
-> **User sees:** Locked · required by &lt;module&gt;. The checkbox is disabled.  
-> **Prevented:** Removal of the dependency.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Remove the dependent module first if the service is not wanted.  
-> **Resumes at:** [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** Configuration scenario H
- **Source files:** src/pages/SolutionPages.tsx

</details>

<a id="ex-23"></a>
### EX-23 Missing mandatory dependency in the draft

Workflow type: Exception · Stages: [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13)

**Trigger:** Save draft is clicked while a required dependency is unselected.  
-> **User sees:** &lt;module&gt; is missing &lt;dependency&gt;.  
-> **Prevented:** Saving the draft.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Open dependencies and click Add required, then Save draft.  
-> **Resumes at:** [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SB-06
- **Source files:** src/store/workspace.ts

</details>

<a id="ex-24"></a>
### EX-24 Stale draft

Workflow type: Exception · Stages: [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13)

**Trigger:** The draft changed after the builder was opened.  
-> **User sees:** This draft changed since you opened it.  
-> **Prevented:** Overwriting the newer draft.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Click Reload current draft and reapply the change.  
-> **Resumes at:** [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/workspace.test.ts
- **Source files:** src/store/workspace.ts

</details>

<a id="ex-25"></a>
### EX-25 Module activation blocked

Workflow type: Exception · Stages: [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

**Trigger:** A dependency is inactive or required master data is missing.  
-> **User sees:** Missing: &lt;reason&gt; on the activation card and the same reason after Confirm.  
-> **Prevented:** Activation. The previous set remains.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate the dependency or create the required site, property, room type, or room, then activate again.  
-> **Resumes at:** [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/hotel.test.ts; src/test/commercial.test.ts
- **Source files:** src/store/activation.ts
- **Known issues:** [LIM-17](#lim-17)

</details>

<details><summary>LIM-17 — Setup links point to pages the first administrator cannot open</summary>

- **Current implemented behavior:** Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- **Expected functional behavior:** A fix link opens the screen where the responsible actor can correct the condition.
- **Known defect or limitation:** Some recovery links end in a refusal.
- **Recommended correction:** Point each fix link to a page the current actor can use, or name the responsible actor.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/readiness.ts

</details>

<a id="ex-26"></a>
### EX-26 Submodule before parent module

Workflow type: Exception · Stages: [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

**Trigger:** SUB-0046 is activated while MOD-031 is inactive.  
-> **User sees:** SUB-0046 cannot activate while MOD-031 is inactive.  
-> **Prevented:** Submodule activation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate MOD-031, then the submodule.  
-> **Resumes at:** [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/activation.ts

</details>

<a id="ex-60"></a>
### EX-60 Module deactivation with active dependents

Workflow type: Exception

**Trigger:** Deactivate is used on a module that another active module requires.  
-> **User sees:** Deactivate &lt;modules&gt; before removing &lt;module&gt;.  
-> **Prevented:** Deactivation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Deactivate the dependent modules first.  
-> **Resumes at:** [BZ-09](BUSINESS_CONFIGURATION_FLOWS.md#bz-09)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/activation.ts

</details>

## Roles exceptions

<a id="ex-27"></a>
### EX-27 Permission for an inactive module

Workflow type: Exception · Stages: [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15), [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29)

**Trigger:** A configuration permission is saved before its module is active.  
-> **User sees:** rooms.configure cannot be saved while MOD-002 is inactive. or the matching message.  
-> **Prevented:** Saving the role.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate the module, then save the role.  
-> **Resumes at:** [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) or [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/hotel.test.ts; src/test/housekeeping.test.ts
- **Source files:** src/store/grants.ts

</details>

<a id="ex-28"></a>
### EX-28 Missing scope target

Workflow type: Exception · Stages: [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15), [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29)

**Trigger:** SITE, DEPARTMENT, or TEAM scope is saved without a target.  
-> **User sees:** Select a named target for this scope.  
-> **Prevented:** Saving the role.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Choose a Site target or Department target. TEAM has no picker in the current editor.  
-> **Resumes at:** [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/grants.ts
- **Known issues:** [LIM-05](#lim-05)

</details>

<details><summary>LIM-05 — TEAM scope and DEPARTMENT scope on a new business</summary>

- **Current implemented behavior:** The role editor offers TEAM but has no team target picker, so saving fails with Select a named target for this scope. DEPARTMENT has a picker, but a new business has no department until housekeeping eligibility creates one.
- **Expected functional behavior:** TEAM and DEPARTMENT scopes accept named targets (SCR-A14).
- **Known defect or limitation:** Team-scoped and early department-scoped roles cannot be saved from the editor.
- **Recommended correction:** Add a team target picker and a way to create departments and teams during setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/grants.ts

</details>

## Attendance exceptions

<a id="ex-29"></a>
### EX-29 Attendance setup without grant

Workflow type: Exception · Stages: [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16)

**Trigger:** Attendance setup is opened with setup authority only.  
-> **User sees:** Access denied. Attendance setup needs the attendance administrator grant.  
-> **Prevented:** Opening attendance setup.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Apply setup allowlist or assign an attendance administrator role.  
-> **Resumes at:** [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/AccessPages.tsx

</details>

<a id="ex-30"></a>
### EX-30 Attendance policy refused

Workflow type: Exception · Stages: [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16)

**Trigger:** MOD-031 is inactive or the site timezone differs from Asia/Dhaka.  
-> **User sees:** MOD-031 is inactive. Attendance setup stays closed. or Site timezone must match the site.  
-> **Prevented:** Saving the policy.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate MOD-031 or use a site with the Asia/Dhaka timezone.  
-> **Resumes at:** [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/AccessPages.tsx; src/store/api.ts
- **Known issues:** [LIM-16](#lim-16)

</details>

<details><summary>LIM-16 — Attendance policy form limits</summary>

- **Current implemented behavior:** Site timezone offers only Asia/Dhaka. Save policy always creates a new policy record. Allow correction and Expected sequence rules are stored but not read by later operations.
- **Expected functional behavior:** Site timezone comes from the site and the same form edits the saved policy (SCR-A18).
- **Known defect or limitation:** A site in another timezone cannot save a policy, and repeated saves accumulate policies.
- **Recommended correction:** Derive the timezone from the site and update the existing policy.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="ex-53"></a>
### EX-53 Inactive module or submodule

Workflow type: Exception · Stages: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

**Trigger:** MOD-031 or SUB-0046 is inactive when the employee tries to clock in.  
-> **User sees:** MOD-031 is inactive. or SUB-0046 is inactive. The clock buttons are hidden and View attendance history is offered.  
-> **Prevented:** New clock events. History remains readable.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Reactivate MOD-031 and SUB-0046 in Solution builder.  
-> **Resumes at:** [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-33; WF-69; SB-02; SB-04
- **Source files:** src/store/eligibility.ts
- **Known issues:** [LIM-40](#lim-40)

</details>

<details><summary>LIM-40 — Deactivating a module also clears its submodules</summary>

- **Current implemented behavior:** Deactivating MOD-031 removes its active submodules. Reactivating MOD-031 does not restore SUB-0046.
- **Expected functional behavior:** Reactivating MOD-031 restores clock events only when SUB-0046 is also active (SCR-A16).
- **Known defect or limitation:** The administrator must also reactivate SUB-0046.
- **Recommended correction:** State this in the deactivation dialog or restore previously active submodules.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/activation.ts

</details>

<a id="ex-54"></a>
### EX-54 Invalid clock action

Workflow type: Exception · Stages: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

**Trigger:** Location is missing or out of range, the site is not permitted, or the action is out of sequence.  
-> **User sees:** Location is required for this site., Select a permitted work site., or an invalid-action message.  
-> **Prevented:** Recording the event.  
-> **Resolved by:** Operational employee  
-> **Recovery:** Correct the input or use the offered next action.  
-> **Resumes at:** [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/api.ts

</details>

<a id="ex-61"></a>
### EX-61 Offline clock action

Workflow type: Recovery · Stages: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

**Trigger:** A clock action is taken while offline mode is on.  
-> **User sees:** CLOCK IN queued. Pending Sync.  
-> **Prevented:** Immediate recording.  
-> **Resolved by:** Operational employee  
-> **Recovery:** Sync when online. If the module was deactivated meanwhile, the queued action fails.  
-> **Resumes at:** [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-53; SB-07
- **Source files:** src/store/offline.ts

</details>

## People exceptions

<a id="ex-31"></a>
### EX-31 Duplicate employee identifier

Workflow type: Exception · Stages: [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17), [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)

**Trigger:** The employee or person identifier is already used.  
-> **User sees:** Employee identifier must be unique in this business. or Person identifier must be unique in this business.  
-> **Prevented:** Creating the duplicate.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Use another identifier or edit the existing person.  
-> **Resumes at:** [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17) or [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/AccessPages.tsx; src/store/hotel.ts

</details>

<a id="ex-41"></a>
### EX-41 Ineligible housekeeping person

Workflow type: Exception · Stages: [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)

**Trigger:** The person is inactive or belongs to another property.  
-> **User sees:** An inactive person cannot be marked eligible. or an eligibility refusal.  
-> **Prevented:** Eligibility.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Activate the person or choose a person on this property.  
-> **Resumes at:** [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/housekeeping.test.ts
- **Source files:** src/store/housekeepingConfig.ts

</details>

## Hotel exceptions

<a id="ex-32"></a>
### EX-32 Property setup without permission or module

Workflow type: Exception · Stages: [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18)

**Trigger:** MOD-001 is inactive or property.configure is missing.  
-> **User sees:** MOD-001 is not active or property.configure is not granted.  
-> **Prevented:** Saving the property.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate MOD-001 and grant property.configure.  
-> **Resumes at:** [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/hotel.test.ts
- **Source files:** src/store/hotel.ts

</details>

<a id="ex-33"></a>
### EX-33 Invalid property

Workflow type: Exception · Stages: [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18)

**Trigger:** The site belongs to another business or the business already has a property.  
-> **User sees:** The site belongs to another business. or This business already has a property.  
-> **Prevented:** Saving the property.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Select a site in this business or edit the existing property.  
-> **Resumes at:** [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/hotel.test.ts
- **Source files:** src/store/hotel.ts

</details>

<a id="ex-34"></a>
### EX-34 Duplicate hotel configuration code

Workflow type: Exception · Stages: [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20), [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21), [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22), [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27)

**Trigger:** An accommodation, room type, room, amenity, rate plan, or charge type code is reused.  
-> **User sees:** A message that the code must be unique in this property.  
-> **Prevented:** Creating the duplicate.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Change the code or edit the existing record.  
-> **Resumes at:** The same configuration screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/hotel.test.ts; src/test/housekeeping.test.ts
- **Source files:** src/store/hotel.ts; src/store/commercial.ts; src/store/housekeepingConfig.ts

</details>

<a id="ex-35"></a>
### EX-35 Invalid capacity

Workflow type: Exception · Stages: [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21)

**Trigger:** Maximum occupancy is below Maximum adults or values are not whole numbers.  
-> **User sees:** Maximum occupancy cannot be less than maximum adults.  
-> **Prevented:** Saving capacity.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Correct the counts and click Save capacity.  
-> **Resumes at:** [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/hotel.test.ts
- **Source files:** src/store/hotel.ts

</details>

<a id="ex-36"></a>
### EX-36 Rate plan activation refused

Workflow type: Exception · Stages: [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23)

**Trigger:** Pricing is missing for an eligible room type or schedules overlap.  
-> **User sees:** Activation needs a pricing schedule for every eligible room type. or Resolve overlapping pricing schedules before activation.  
-> **Prevented:** Rate plan activation.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Add or correct pricing on the Pricing tab and activate again.  
-> **Resumes at:** [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/commercial.test.ts
- **Source files:** src/store/commercial.ts

</details>

<a id="ex-37"></a>
### EX-37 Package on a draft rate plan

Workflow type: Exception · Stages: [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23)

**Trigger:** Attach package is used before the plan is active.  
-> **User sees:** Attach a package only to an active rate plan.  
-> **Prevented:** Package attachment.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Activate the plan first.  
-> **Resumes at:** [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/commercial.test.ts
- **Source files:** src/store/commercial.ts

</details>

<a id="ex-38"></a>
### EX-38 Rejected sell limit and configuration exception

Workflow type: Recovery · Stages: [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24)

**Trigger:** A negative or fractional sell limit is saved.  
-> **User sees:** Sell limit must be a whole number of zero or greater. An OPEN configuration exception is recorded.  
-> **Prevented:** Saving the invalid limit. The open exception blocks readiness.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve.  
-> **Resumes at:** [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/commercial.test.ts
- **Source files:** src/store/commercial.ts; src/pages/CommercialPages.tsx

</details>

<a id="ex-39"></a>
### EX-39 Incomplete policy

Workflow type: Exception · Stages: [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25)

**Trigger:** A conditional policy field is empty or no changeable field is selected.  
-> **User sees:** The matching validation message, such as Select at least one changeable field.  
-> **Prevented:** Saving the policy.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Complete the field and save again.  
-> **Resumes at:** [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/commercial.test.ts
- **Source files:** src/store/commercial.ts

</details>

<a id="ex-40"></a>
### EX-40 Invalid housekeeping checklist

Workflow type: Exception · Stages: [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26)

**Trigger:** A checklist item is blank or item order is duplicated.  
-> **User sees:** A required item cannot be blank. or Item order must be unique.  
-> **Prevented:** Saving the checklist.  
-> **Resolved by:** Hotel Configuration Administrator  
-> **Recovery:** Fill the item or correct the order and save.  
-> **Resumes at:** [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/housekeeping.test.ts
- **Source files:** src/store/housekeepingConfig.ts

</details>

## Readiness exceptions

<a id="ex-42"></a>
### EX-42 Incomplete workspace readiness

Workflow type: Recovery · Stages: [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30)

**Trigger:** One or more applicable readiness checks fail.  
-> **User sees:** Failed checks with Evidence and Owner. Mark ready is replaced by Fix &lt;check&gt;.  
-> **Prevented:** Marking ready and activation.  
-> **Resolved by:** The check owner  
-> **Recovery:** Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.  
-> **Resumes at:** [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-14; src/test/readiness.test.ts
- **Source files:** src/pages/ReadinessCenter.tsx; src/store/readiness.ts

</details>

<a id="ex-43"></a>
### EX-43 Stale readiness

Workflow type: Exception · Stages: [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30), [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31)

**Trigger:** A record changes after the workspace was marked ready.  
-> **User sees:** Readiness is stale. Activate workspace is refused with Readiness is stale. Recheck and mark ready again.  
-> **Prevented:** Workspace activation.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.  
-> **Resumes at:** [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** src/test/readiness.test.ts covers the store refusal
- **Source files:** src/pages/ReadinessCenter.tsx; src/store/readiness.ts
- **Known issues:** [LIM-07](#lim-07)

</details>

<details><summary>LIM-07 — Stale readiness cannot be marked ready again from the screen</summary>

- **Current implemented behavior:** When a workspace is READY and a record later changes, the screen says Mark ready again before activation but shows only Activate workspace, which is refused.
- **Expected functional behavior:** The administrator rechecks and marks ready again before activation.
- **Known defect or limitation:** The workspace can remain stuck in READY.
- **Recommended correction:** Show Mark ready whenever the stored readiness is stale.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/ReadinessCenter.tsx, src/store/readiness.ts

</details>

## Access exceptions

<a id="ex-48"></a>
### EX-48 Pending role assignment

Workflow type: Exception · Stages: [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34), [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35), [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36)

**Trigger:** An accepted operational user signs in before Assign role.  
-> **User sees:** Role assignment is still pending on Home. /reservations returns 403 Forbidden.  
-> **Prevented:** Operational access.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** The administrator clicks Assign role → Confirm. The employee signs in again.  
-> **Resumes at:** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-34; ROLE-X08
- **Source files:** src/pages/DashboardPage.tsx; src/store/invitations.ts

</details>

<a id="ex-49"></a>
### EX-49 Role assignment before acceptance

Workflow type: Exception · Stages: [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34)

**Trigger:** Assign role is clicked for a user who is not ACTIVE.  
-> **User sees:** Assign role requires an Active account.  
-> **Prevented:** Role assignment.  
-> **Resolved by:** Operational employee  
-> **Recovery:** The employee accepts the invitation first.  
-> **Resumes at:** [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/grants.ts

</details>

<a id="ex-50"></a>
### EX-50 Suspended account

Workflow type: Exception · Stages: [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)

**Trigger:** An operational account is SUSPENDED.  
-> **User sees:** Sign-in fails. A clock command is refused with This account is not Active.  
-> **Prevented:** Sign-in and operational commands.  
-> **Resolved by:** An administrator with core.user.manage  
-> **Recovery:** Click Restore on Operational users or Reactivate on the Harborline user record.  
-> **Resumes at:** Sign in

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-31
- **Source files:** src/store/invitations.ts; src/store/eligibility.ts
- **Known issues:** [LIM-06](#lim-06)

</details>

<details><summary>LIM-06 — First administrator cannot suspend or restore operational users</summary>

- **Current implemented behavior:** Suspend and Restore on Operational users require core.user.manage. The first administrator holds only core.user.create, so both actions are refused.
- **Expected functional behavior:** SCR-A15 lists Suspend and Restore as user-administration actions for the tenant administrator.
- **Known defect or limitation:** A newly onboarded tenant cannot suspend an operational account from its own administration.
- **Recommended correction:** Grant the first administrator the user-management permission required for suspend and restore, or align the check with the bootstrap grant.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<a id="ex-51"></a>
### EX-51 Missing business membership

Workflow type: Exception · Stages: [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)

**Trigger:** The user has no active membership in the business.  
-> **User sees:** No active business membership. Request access from the company administrator. or This account has no active membership in the current business.  
-> **Prevented:** Business selection and operational commands.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Issue an invitation for that business.  
-> **Resumes at:** [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/isolation.test.ts
- **Source files:** src/components/BusinessSwitcher.tsx; src/store/eligibility.ts
- **Known issues:** [LIM-20](#lim-20)

</details>

<details><summary>LIM-20 — One operational account belongs to one business</summary>

- **Current implemented behavior:** An operational account is created in one business. Send invitation is refused once the account is Active, so an existing user cannot be added to a second business.
- **Expected functional behavior:** Cross-business membership remains Open under MBD-004.
- **Known defect or limitation:** Operational business switching has no implemented path for a newly onboarded user.
- **Recommended correction:** Decide MBD-004 and then add a membership action for additional businesses.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<a id="ex-52"></a>
### EX-52 Insufficient permissions

Workflow type: Exception · Stages: [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)

**Trigger:** The user opens a route or action without the required permission.  
-> **User sees:** 403 Forbidden with Back to My Dashboard, or an Access denied alert.  
-> **Prevented:** Opening the page or performing the action.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Add the permission to the user's role or assign the appropriate role.  
-> **Resumes at:** The refused page

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-63; ROLE-X06
- **Source files:** src/auth/access.ts; src/components/ForbiddenView.tsx

</details>

<a id="ex-55"></a>
### EX-55 Inactive workspace

Workflow type: Exception · Stages: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

**Trigger:** An operational command is attempted before the workspace is ACTIVE.  
-> **User sees:** The workspace is not Active. Operational commands stay closed.  
-> **Prevented:** The operational command.  
-> **Resolved by:** First Customer Administrator  
-> **Recovery:** Activate the workspace.  
-> **Resumes at:** [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/eligibility.ts

</details>

## General exceptions

<a id="ex-62"></a>
### EX-62 Concurrent record change

Workflow type: Recovery

**Trigger:** Another change was saved after the record was opened.  
-> **User sees:** A message that the record changed since it was opened.  
-> **Prevented:** Overwriting the newer record.  
-> **Resolved by:** The same user  
-> **Recovery:** Reload the record and retry.  
-> **Resumes at:** The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/api.ts

</details>

## Not implemented

The application has no public self-registration, one-time-password verification, social login, multi-factor authentication, or password recovery. Customers are registered by the Platform Superadmin and users join by invitation.

<a id="known-issues"></a>
## Known defects and limitations

<a id="bug-001"></a>
<details><summary>BUG-001 — Global integration monitoring</summary>

- **Current implemented behavior:** The page returns 403 Forbidden. The actor remains outside the list.
- **Expected functional behavior:** The platform monitor opens the integration event list.
- **Known defect or limitation:** The platform administrator cannot monitor failed integration events from the menu provided for that job.
- **Recommended correction:** Align the menu permission, list permission, and route guard for platform integration monitoring.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-001](#bug-001) (High, P1)

</details>

<a id="bug-002"></a>
<details><summary>BUG-002 — My schedule and leave create</summary>

- **Current implemented behavior:** The schedule shows Request leave. The destination returns 403 Forbidden.
- **Expected functional behavior:** The employee can open the leave request form and submit a request.
- **Known defect or limitation:** Employee self-service leave cannot start. HR can still create leave.
- **Recommended correction:** Allow leave.request to open the employee leave list and create route, while keeping manager actions on leave.manage.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-002](#bug-002) (High, P1)

</details>

<a id="bug-003"></a>
<details><summary>BUG-003 — Create meeting</summary>

- **Current implemented behavior:** The room list shows No data. A room booking and the overlap check cannot be completed.
- **Expected functional behavior:** Seeded meeting rooms are listed and a booking can be saved.
- **Known defect or limitation:** The meeting-room booking journey cannot reach a saved room reservation.
- **Recommended correction:** Treat meeting rooms as site reference data for actors who can create meetings.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-003](#bug-003) (High, P1)

</details>

<a id="bug-004"></a>
<details><summary>BUG-004 — Service request create</summary>

- **Current implemented behavior:** Site and Location lists show No data. Location is required, so the employee form cannot be saved. Asset scan can still create a request.
- **Expected functional behavior:** The employee can choose a location at the assigned site and save the request.
- **Known defect or limitation:** Employee self-service issue reporting from the request form is blocked.
- **Recommended correction:** Return the employee's assigned site and its locations as reference options on the request form.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-004](#bug-004) (High, P1)

</details>

<a id="bug-005"></a>
<details><summary>BUG-005 — Meeting detail action items</summary>

- **Current implemented behavior:** The assignee list contains only HL-010 Arif Hossain. An action item can be converted only for the organizer.
- **Expected functional behavior:** The organizer can assign an action item to another employee, including Rafiul, and convert it to that employee's task.
- **Known defect or limitation:** The documented meeting-to-employee-task handoff cannot be completed.
- **Recommended correction:** Offer active employees the organizer is allowed to assign, at least within the organizer sites.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-005](#bug-005) (High, P1)

</details>

<a id="bug-006"></a>
<details><summary>BUG-006 — Application shell and first-administrator session</summary>

- **Current implemented behavior:** No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.
- **Expected functional behavior:** The signed-in user can end the session and return to sign-in.
- **Known defect or limitation:** A signed-in administrator cannot complete session management from the interface.
- **Recommended correction:** Add a sign-out action that clears the stored session and returns to sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-006](#bug-006) (Medium, P2)

</details>

<a id="bug-007"></a>
<details><summary>BUG-007 — Attendance correction approval</summary>

- **Current implemented behavior:** clockInAt became 2026-12-27T09:30:00.000Z. status stayed LATE. shiftId and rosterId became null. lateMinutes became 375.
- **Expected functional behavior:** Approval updates the corrected clock time and keeps the shift that belonged to that attendance record.
- **Known defect or limitation:** The corrected attendance row loses its shift context. Late minutes also depend on the stored instant; the audit browser timezone was UTC, so the late-minute figure is not treated as a separate confirmed defect.
- **Recommended correction:** Keep the existing shift when no roster is found, or seed the yesterday roster that the attendance record already references.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-007](#bug-007) (Medium, P2)

</details>

<a id="bug-008"></a>
<details><summary>BUG-008 — Operational dashboard and reservation workspace</summary>

- **Current implemented behavior:** The dashboard and reservation page used Harbor reservation wording, including Harbor Court reservations.
- **Expected functional behavior:** The workspace describes Cedarline Court.
- **Known defect or limitation:** A newly onboarded hotel sees another property's reservation context.
- **Recommended correction:** Render the signed-in business and property names.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-008](#bug-008) (Medium, P2)

</details>

<a id="bug-009"></a>
<details><summary>BUG-009 — Operational invitation acceptance</summary>

- **Current implemented behavior:** The operational user record stores a credential field in plaintext. Sign-in compares that field directly.
- **Expected functional behavior:** The credential is stored as a hash, as the first-administrator credential is.
- **Known defect or limitation:** Anyone who can read browser storage can read the operational demo credential.
- **Recommended correction:** Store a hash and compare the hash at sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-009](#bug-009) (High, P1)

</details>

<a id="bug-010"></a>
<details><summary>BUG-010 — Application shell</summary>

- **Current implemented behavior:** The page showed the Company Admin demonstration persona.
- **Expected functional behavior:** The invalid session is refused and the demonstration persona is not restored as the signed-in user.
- **Known defect or limitation:** An invalid authenticated session falls back to a demonstration persona.
- **Recommended correction:** Clear the invalid session and require sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-010](#bug-010) (High, P1)

</details>

<a id="bug-011"></a>
<details><summary>BUG-011 — Administrator ready page</summary>

- **Current implemented behavior:** The page said Attendance stays unavailable because Attendance was not entitled.
- **Expected functional behavior:** The page describes the Attendance entitlement that was recorded.
- **Known defect or limitation:** The administrator is told Attendance is unavailable after it was entitled and activated.
- **Recommended correction:** Derive the Attendance sentence from the tenant entitlement and activation state.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-011](#bug-011) (Medium, P2)

</details>

<a id="bug-012"></a>
<details><summary>BUG-012 — Sign in</summary>

- **Current implemented behavior:** Sign-in always navigated to /onboarding/ready.
- **Expected functional behavior:** The administrator returns to the company workspace.
- **Known defect or limitation:** A returning administrator is sent back to the onboarding completion page.
- **Recommended correction:** Send a returning administrator to the company dashboard or company setup.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-012](#bug-012) (Medium, P2)

</details>

<a id="bug-013"></a>
<details><summary>BUG-013 — Sign in</summary>

- **Current implemented behavior:** The page says to use the first administrator email.
- **Expected functional behavior:** The instructions cover first administrators and operational users.
- **Known defect or limitation:** Operational users are given instructions for a different account type.
- **Recommended correction:** State that the invited email and the credential set at acceptance are used.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-013](#bug-013) (Low, P3)

</details>

<a id="bug-014"></a>
<details><summary>BUG-014 — Rates and availability</summary>

- **Current implemented behavior:** The page threw RangeError: Invalid time value and rendered no content.
- **Expected functional behavior:** The page explains that an active property is required.
- **Known defect or limitation:** The rates screen crashes instead of showing the configuration prerequisite.
- **Recommended correction:** Skip date generation until a business date exists and show the prerequisite message.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-014](#bug-014) (High, P1)

</details>

<a id="bug-015"></a>
<details><summary>BUG-015 — Register customer</summary>

- **Current implemented behavior:** The review said shared services were included where required. Registration stayed on the review step with only the generic message Please correct the highlighted fields.
- **Expected functional behavior:** The review names the missing shared services, and a refusal names those fields.
- **Known defect or limitation:** An attendance registration can be refused without naming MOD-052 and MOD-053.
- **Recommended correction:** Use the same shared-service rule on the review step and show the returned field errors.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-015](#bug-015) (Medium, P2)

</details>

<a id="bug-016"></a>
<details><summary>BUG-016 — Tenant entitlements</summary>

- **Current implemented behavior:** The page said Module entitled. It is not active. ENT-2002 still omitted MOD-029. The earlier MOD-031 grant receipt gained MOD-029.
- **Expected functional behavior:** The recorded entitlement keeps the earlier modules and adds MOD-029. The module stays inactive.
- **Known defect or limitation:** A later entitlement change can report success without updating the recorded entitlement.
- **Recommended correction:** Update the RECORDED entitlement and keep grant receipts unchanged.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-016](#bug-016) (High, P1)

</details>

<a id="bug-017"></a>
<details><summary>BUG-017 — Roles and permissions</summary>

- **Current implemented behavior:** The button and success message say Assign to Nadia and Role assigned to Nadia.
- **Expected functional behavior:** The confirmation names the signed-in administrator.
- **Known defect or limitation:** The assignment confirmation names a different person.
- **Recommended correction:** Name the current first administrator.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-017](#bug-017) (Medium, P2)

</details>

<a id="bug-018"></a>
<details><summary>BUG-018 — Workspace setup</summary>

- **Current implemented behavior:** The hotel template draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. MOD-048 and MOD-057 were absent. The dependency step reported Missing: None. The clean journey added MOD-048 and MOD-057 manually.
- **Expected functional behavior:** Required shared services for the hotel draft are included or Add required adds them.
- **Known defect or limitation:** A hotel template can omit shared services that later readiness requires.
- **Recommended correction:** Include the required shared services in the hotel template or make Add required add them.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-018](#bug-018) (Medium, P2)

</details>

<a id="bug-019"></a>
<details><summary>BUG-019 — Locations</summary>

- **Current implemented behavior:** The page said No building or floor exists for Harbor Court. Create the property first.
- **Expected functional behavior:** The empty state names the current company or property context.
- **Known defect or limitation:** A Harborline administrator is told that Harbor Court is the missing property.
- **Recommended correction:** Name the current property or state that no property is configured.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-019](#bug-019) (Low, P3)

</details>

<a id="lim-01"></a>
<details><summary>LIM-01 — Attendance minimum employee is stored as Pending</summary>

- **Current implemented behavior:** Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee.
- **Expected functional behavior:** Save employee creates an Active minimum employee that satisfies readiness and can later accept an invitation (SCR-A13, WT-A01 step 24).
- **Known defect or limitation:** The Minimum employee readiness check stays failed, so an attendance-only workspace cannot be marked ready. An invitation for that employee would also be refused at acceptance.
- **Recommended correction:** Store the minimum attendance employee as ACTIVE, or give the attendance administrator an activation action on Attendance setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/api.ts buildRecord

</details>

<a id="lim-02"></a>
<details><summary>LIM-02 — Operational sign-in always opens the reservation workspace</summary>

- **Current implemented behavior:** After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- **Expected functional behavior:** An attendance employee lands on My Day after business context is resolved (SCR-A05, SCR-A06, SCR-A16).
- **Known defect or limitation:** Non-reservation operational users begin their session on a forbidden page.
- **Recommended correction:** Choose the landing page from the user's effective permissions, defaulting to the user's home dashboard.
- **Reference:** Audit Pass 2 operational finding F-01 (no separate bug identifier); src/pages/OnboardingPages.tsx

</details>

<a id="lim-03"></a>
<details><summary>LIM-03 — Operational navigation is limited to Home and Reservation workspace</summary>

- **Current implemented behavior:** An operational session shows only Home, plus Reservation workspace when reservations.manage is held. Clock in/out is reachable through the Clock status card on Home.
- **Expected functional behavior:** Workspace activation makes operational navigation available, and the attendance employee uses My Day and Clock in (SCR-A12, SCR-A16).
- **Known defect or limitation:** Custom-role users cannot discover the screens their permissions allow.
- **Recommended correction:** Build the operational menu from the effective permissions and active modules.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/layout/AppShell.tsx

</details>

<a id="lim-04"></a>
<details><summary>LIM-04 — Business switching opens an administrator-only page</summary>

- **Current implemented behavior:** Switch business always navigates to /businesses/:id or /businesses/:id/setup. Those routes require core.tenant.configure, so an operational user sees 403 Forbidden after the context changes.
- **Expected functional behavior:** After selecting a business, an operational user continues to My Day (SCR-A06).
- **Known defect or limitation:** The switch succeeds but the destination is refused for non-administrators.
- **Recommended correction:** Route non-administrators to their home dashboard after a business switch.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/components/BusinessSwitcher.tsx

</details>

<a id="lim-05"></a>
<details><summary>LIM-05 — TEAM scope and DEPARTMENT scope on a new business</summary>

- **Current implemented behavior:** The role editor offers TEAM but has no team target picker, so saving fails with Select a named target for this scope. DEPARTMENT has a picker, but a new business has no department until housekeeping eligibility creates one.
- **Expected functional behavior:** TEAM and DEPARTMENT scopes accept named targets (SCR-A14).
- **Known defect or limitation:** Team-scoped and early department-scoped roles cannot be saved from the editor.
- **Recommended correction:** Add a team target picker and a way to create departments and teams during setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/grants.ts

</details>

<a id="lim-06"></a>
<details><summary>LIM-06 — First administrator cannot suspend or restore operational users</summary>

- **Current implemented behavior:** Suspend and Restore on Operational users require core.user.manage. The first administrator holds only core.user.create, so both actions are refused.
- **Expected functional behavior:** SCR-A15 lists Suspend and Restore as user-administration actions for the tenant administrator.
- **Known defect or limitation:** A newly onboarded tenant cannot suspend an operational account from its own administration.
- **Recommended correction:** Grant the first administrator the user-management permission required for suspend and restore, or align the check with the bootstrap grant.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<a id="lim-07"></a>
<details><summary>LIM-07 — Stale readiness cannot be marked ready again from the screen</summary>

- **Current implemented behavior:** When a workspace is READY and a record later changes, the screen says Mark ready again before activation but shows only Activate workspace, which is refused.
- **Expected functional behavior:** The administrator rechecks and marks ready again before activation.
- **Known defect or limitation:** The workspace can remain stuck in READY.
- **Recommended correction:** Show Mark ready whenever the stored readiness is stale.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/ReadinessCenter.tsx, src/store/readiness.ts

</details>

<a id="lim-08"></a>
<details><summary>LIM-08 — Entitlement withdrawal is unavailable</summary>

- **Current implemented behavior:** Withdraw selected module always returns Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.
- **Expected functional behavior:** Withdraw stops new selection and new activation and keeps history (SCR-A03). Whether an active module is also deactivated remains Open.
- **Known defect or limitation:** A recorded entitlement cannot be reduced.
- **Recommended correction:** Implement withdrawal once the dependent-module decision is made.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/onboarding.ts

</details>

<a id="lim-09"></a>
<details><summary>LIM-09 — Tenant retirement is unavailable</summary>

- **Current implemented behavior:** Tenant detail shows Terminal deactivation is unresolved and offers no Retire action.
- **Expected functional behavior:** Retire is available for Active or Suspended tenants with a required reason (SCR-A02).
- **Known defect or limitation:** The terminal tenant lifecycle step is absent.
- **Recommended correction:** Add Retire after the lifecycle decision is approved.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/PlatformPages.tsx

</details>

<a id="lim-10"></a>
<details><summary>LIM-10 — Invitation acceptance errors replace the form</summary>

- **Current implemented behavior:** If the two demo credentials differ, the acceptance form is replaced by an error alert. The user must reload the invitation link.
- **Expected functional behavior:** A validation error keeps the entered values so the user can correct them (Tranche A shared screen rules).
- **Known defect or limitation:** A simple mismatch interrupts acceptance.
- **Recommended correction:** Show the mismatch beside the field and keep the form open.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx

</details>

<a id="lim-11"></a>
<details><summary>LIM-11 — Resending an open operational invitation leaves the previous link usable</summary>

- **Current implemented behavior:** Resend on an Invited operational account creates a new invitation without closing the earlier INVITED invitation. Acceptance checks the invitation token and the account state, so the earlier link can still be accepted.
- **Expected functional behavior:** The success message states that the previous link no longer applies after the new token is stored.
- **Known defect or limitation:** Two valid links can exist for the same account.
- **Recommended correction:** Close the earlier invitation when a new one is issued.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts resendOperationalInvite

</details>

<a id="lim-12"></a>
<details><summary>LIM-12 — Operational sign-in does not check tenant status</summary>

- **Current implemented behavior:** Operational sign-in checks only account state and credential. A user of a suspended tenant can open a session. Clock commands are still refused with TENANT_INACTIVE.
- **Expected functional behavior:** Every operation checks tenant state (Tranche A section 5). Suspension stops new operational commands (SCR-A02).
- **Known defect or limitation:** Session entry and command enforcement disagree for a suspended tenant.
- **Recommended correction:** Refuse operational sign-in while the tenant is suspended or retired.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts, src/store/eligibility.ts

</details>

<a id="lim-13"></a>
<details><summary>LIM-13 — Operational account defaults</summary>

- **Current implemented behavior:** If Linked employee is empty, Create user links the first employee in the business. If Intended role is empty, Send invitation uses the first company role containing attendance.clock.execute. The email field starts with a sample address.
- **Expected functional behavior:** The administrator explicitly links an employee and chooses a grantable role (SCR-A15).
- **Known defect or limitation:** An account or invitation can be attached to an unintended employee or role.
- **Recommended correction:** Require explicit selections and leave the email field empty.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="lim-14"></a>
<details><summary>LIM-14 — Role removal is unavailable</summary>

- **Current implemented behavior:** Operational users offers Assign role only. There is no unassign control.
- **Expected functional behavior:** The reviewed specification does not define a role-removal action. This requirement is missing.
- **Known defect or limitation:** An assigned role cannot be withdrawn from the interface.
- **Recommended correction:** Define whether and how an assigned role is removed before implementing it.
- **Reference:** Audit Pass 2 configuration scenario J; src/pages/AccessPages.tsx

</details>

<a id="lim-15"></a>
<details><summary>LIM-15 — Configuration role assignment replaces allowlist grants</summary>

- **Current implemented behavior:** Assign to Nadia rebuilds the administrator's permissions from core.* permissions plus assigned roles. Allowlist grants such as property.configure or attendance.policy.manage are dropped unless the assigned role includes them.
- **Expected functional behavior:** Adding a later permission keeps earlier grants (Tranche B section 5).
- **Known defect or limitation:** An administrator can lose a setup grant after assigning a narrower role.
- **Recommended correction:** Preserve independently granted setup permissions or fold the allowlist into the configuration role.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/hotel.ts assignConfigurationRole

</details>

<a id="lim-16"></a>
<details><summary>LIM-16 — Attendance policy form limits</summary>

- **Current implemented behavior:** Site timezone offers only Asia/Dhaka. Save policy always creates a new policy record. Allow correction and Expected sequence rules are stored but not read by later operations.
- **Expected functional behavior:** Site timezone comes from the site and the same form edits the saved policy (SCR-A18).
- **Known defect or limitation:** A site in another timezone cannot save a policy, and repeated saves accumulate policies.
- **Recommended correction:** Derive the timezone from the site and update the existing policy.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="lim-17"></a>
<details><summary>LIM-17 — Setup links point to pages the first administrator cannot open</summary>

- **Current implemented behavior:** Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- **Expected functional behavior:** A fix link opens the screen where the responsible actor can correct the condition.
- **Known defect or limitation:** Some recovery links end in a refusal.
- **Recommended correction:** Point each fix link to a page the current actor can use, or name the responsible actor.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/readiness.ts

</details>

<a id="lim-18"></a>
<details><summary>LIM-18 — Business lifecycle status stays Setup</summary>

- **Current implemented behavior:** Workspace activation sets workspaceState to ACTIVE but leaves the business status at SETUP.
- **Expected functional behavior:** SCR-A08 shows business state and workspace state separately. The transition of business state to Active is not defined in the reviewed sources.
- **Known defect or limitation:** The Businesses list continues to show SETUP after activation.
- **Recommended correction:** Define when a business becomes Active and apply that transition.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/readiness.ts

</details>

<a id="lim-19"></a>
<details><summary>LIM-19 — Existing site on business creation is only a reference</summary>

- **Current implemented behavior:** Choosing Existing site stores that site identifier on the new business. The site remains owned by its original business, so the new business still has no sites.
- **Expected functional behavior:** SCR-A08 allows an optional site from the same tenant but does not define ownership transfer. This requirement is missing.
- **Known defect or limitation:** The administrator may expect the site to move to the new business.
- **Recommended correction:** Define the intended meaning of the optional site before changing behavior.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/organization.ts

</details>

<a id="lim-20"></a>
<details><summary>LIM-20 — One operational account belongs to one business</summary>

- **Current implemented behavior:** An operational account is created in one business. Send invitation is refused once the account is Active, so an existing user cannot be added to a second business.
- **Expected functional behavior:** Cross-business membership remains Open under MBD-004.
- **Known defect or limitation:** Operational business switching has no implemented path for a newly onboarded user.
- **Recommended correction:** Decide MBD-004 and then add a membership action for additional businesses.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<a id="lim-21"></a>
<details><summary>LIM-21 — Front desk and housekeeping operational roles have no workspace</summary>

- **Current implemented behavior:** frontdesk.checkin can be saved on a role but no screen uses it. Housekeeping permissions can be saved, but the operational menu does not expose housekeeping screens and newly created rooms stay UNCONFIGURED, so no dirty room can be assigned.
- **Expected functional behavior:** Cleaning, inspection, and check-in execution are outside Tranche B.
- **Known defect or limitation:** These roles can be assigned but have no first operational action in a newly onboarded business.
- **Recommended correction:** Implement the later operational tranche.
- **Reference:** V3.5 Tranche B section 7; src/pages/OperationsPages.tsx

</details>

<a id="lim-22"></a>
<details><summary>LIM-22 — Platform administrator has no sign-in</summary>

- **Current implemented behavior:** The platform administrator is reached through the Actor switcher or Start clean onboarding. The sign-in page accepts only first administrators and operational users.
- **Expected functional behavior:** Amina signs in on SCR-A05 and opens the platform dashboard.
- **Known defect or limitation:** The platform administrator's own authentication is not simulated.
- **Recommended correction:** Add platform-user sign-in when authentication is implemented.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx, src/context/AppContext.tsx

</details>

<a id="lim-23"></a>
<details><summary>LIM-23 — Attendance-only demo fixture uses an unknown system</summary>

- **Current implemented behavior:** Demo tools → Attendance only writes system SYS-WORKFORCE into the Harbor draft. The catalog does not contain that system, so Save draft later reports Unknown identifier SYS-WORKFORCE.
- **Expected functional behavior:** The attendance system is SYS-ATT.
- **Known defect or limitation:** The labeled fixture cannot be saved again in the builder.
- **Recommended correction:** Use SYS-ATT in the fixture.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/harborFixtures.ts

</details>

<a id="lim-24"></a>
<details><summary>LIM-24 — Menu items are not filtered by permission</summary>

- **Current implemented behavior:** The first-administrator sidebar always lists hotel and attendance setup items. Pages open for setup authority, and saves are refused until the matching grant exists. Only Charge types is hidden while MOD-005 is inactive.
- **Expected functional behavior:** A user without the permission sees the menu item hidden or receives 403 (Tranche B section 4).
- **Known defect or limitation:** An attendance-only administrator sees hotel menus.
- **Recommended correction:** Filter navigation by active modules and effective permissions.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/layout/AppShell.tsx, src/nav/menus.ts

</details>

<a id="lim-25"></a>
<details><summary>LIM-25 — Human resources module has no setup path for a new tenant</summary>

- **Current implemented behavior:** MOD-029 can be entitled and activated, but the role editor offers no workforce permissions and the first administrator cannot open /m/employees.
- **Expected functional behavior:** When MOD-029 is active, the HR administrator registers employees (UC-A19, SCR-A13).
- **Known defect or limitation:** HR-based employee registration is available only in the Harborline demonstration.
- **Recommended correction:** Expose workforce permissions in the role editor and provide the HR employee screen for new tenants.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="lim-26"></a>
<details><summary>LIM-26 — Business edit and deactivation are absent</summary>

- **Current implemented behavior:** The Businesses list opens a business but offers no Edit name or Deactivate business action.
- **Expected functional behavior:** SCR-A08 proposes Edit name, Deactivate business, and Reactivate.
- **Known defect or limitation:** A business cannot be renamed or deactivated.
- **Recommended correction:** Add the proposed business lifecycle actions once approved.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OrganizationPages.tsx

</details>

<a id="lim-27"></a>
<details><summary>LIM-27 — Tenant activation notice is not visible to the first administrator</summary>

- **Current implemented behavior:** Activate tenant stores an unread notification for the first administrator, but that account has no inbox.view permission.
- **Expected functional behavior:** Tenant activation notifies the first administrator (SCR-A02).
- **Known defect or limitation:** The handoff back to the customer administrator is not shown in the interface.
- **Recommended correction:** Show the activation notice on the first administrator's home.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/onboarding.ts

</details>

<a id="lim-28"></a>
<details><summary>LIM-28 — Operational invitation has no timed expiry</summary>

- **Current implemented behavior:** Operational invitations expire only through Apply expiry fixture. First-administrator invitations use a 72-hour demonstration expiry.
- **Expected functional behavior:** Invitation expiry duration remains Open under PX-DEC-001.
- **Known defect or limitation:** Operational invitations do not expire on their own.
- **Recommended correction:** Apply the agreed expiry policy to both invitation kinds.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<a id="lim-29"></a>
<details><summary>LIM-29 — Role editor stays in edit mode after saving</summary>

- **Current implemented behavior:** After Save role, the editor keeps that role selected in Edit role. Entering a new name and saving again overwrites the same role unless Edit role is cleared.
- **Expected functional behavior:** Creating another role starts a new role.
- **Known defect or limitation:** An administrator can unintentionally overwrite the previous role.
- **Recommended correction:** Return the editor to create mode after saving or add a New role action.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="lim-30"></a>
<details><summary>LIM-30 — Legacy role form and Harborline user form</summary>

- **Current implemented behavior:** Create role below the role editor opens the legacy role form, which stores no scope. Users created on /m/users are activated directly by the administrator and have no credential, so they cannot sign in.
- **Expected functional behavior:** An operational user accepts an invitation and sets a password (SCR-A15, SCR-A17).
- **Known defect or limitation:** The Harborline user form does not produce a sign-in-capable account.
- **Recommended correction:** Route user onboarding through the operational invitation flow.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/metadata/forms.ts, src/store/api.ts

</details>

<a id="lim-31"></a>
<details><summary>LIM-31 — Approved leave does not change the roster</summary>

- **Current implemented behavior:** After leave approval, the overlapping roster entry remains SCHEDULED.
- **Expected functional behavior:** The reviewed sources do not define whether approved leave rewrites the roster. This requirement is missing.
- **Known defect or limitation:** The employee's schedule can still show a shift during approved leave.
- **Recommended correction:** Define the roster effect of approved leave.
- **Reference:** Audit Pass 2 supplementary case WF-30 (no bug identifier)

</details>

<a id="lim-32"></a>
<details><summary>LIM-32 — Activation panel uses the unsaved selection</summary>

- **Current implemented behavior:** The Activation panel is built from the current on-screen selection even when Save draft has not been clicked. Readiness reads the saved draft plus active modules.
- **Expected functional behavior:** Activation uses the saved selection, as the panel text states.
- **Known defect or limitation:** Unsaved selections can be activated or appear in the panel.
- **Recommended correction:** Save the draft before activation or build the panel from the saved draft.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/SolutionPages.tsx, src/pages/AccessPages.tsx

</details>

<a id="lim-33"></a>
<details><summary>LIM-33 — Company setup milestone stays pending</summary>

- **Current implemented behavior:** On tenant detail, the Company setup milestone remains pending after the company profile is saved.
- **Expected functional behavior:** Milestones reflect completed onboarding steps.
- **Known defect or limitation:** The platform view understates progress.
- **Recommended correction:** Derive the milestone from the saved company profile.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/PlatformPages.tsx

</details>

<a id="lim-34"></a>
<details><summary>LIM-34 — Operational role deactivation is not enforced</summary>

- **Current implemented behavior:** Deactivate role on the legacy role detail sets INACTIVE, but an operational user's permissions are read from assigned roles regardless of role status.
- **Expected functional behavior:** Role deactivation is Proposed and not fully specified (SCR-A14).
- **Known defect or limitation:** Deactivating a role does not remove an operational user's access.
- **Recommended correction:** Define role deactivation and enforce it when resolving permissions.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts operationalActor

</details>

<a id="lim-35"></a>
<details><summary>LIM-35 — Handoffs between actors use demonstration controls</summary>

- **Current implemented behavior:** Invitations are opened from the Simulated invitation inbox or a link on the administrator's screen. Returning to an administrator requires Demo tools → Sign in or the Actor switcher.
- **Expected functional behavior:** Invitation notices are delivered to the invited person, and each person signs in on their own device.
- **Known defect or limitation:** The browser simulation has no email delivery and no separate sessions.
- **Recommended correction:** Deliver invitations through the notification service and keep independent sessions.
- **Reference:** Simulation boundary; src/pages/PlatformPages.tsx, src/layout/AppShell.tsx

</details>

<a id="lim-36"></a>
<details><summary>LIM-36 — Business context is lost when another user signs in</summary>

- **Current implemented behavior:** Only one business selection is stored. After another user selects a business, a returning administrator with several businesses has No business selected.
- **Expected functional behavior:** Business context is shown after sign-in when membership exists (SCR-A06).
- **Known defect or limitation:** The returning administrator must select a business again.
- **Recommended correction:** Store business selection per user.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/context.ts

</details>

<a id="lim-37"></a>
<details><summary>LIM-37 — Reservation policy cannot be saved unchanged</summary>

- **Current implemented behavior:** Save on Reservation policies and Property policies is disabled until a value changes, and Fields changeable after confirmation starts empty.
- **Expected functional behavior:** SCR-B10 defaults changeable fields to Dates and Room type.
- **Known defect or limitation:** The administrator must alter a value before the first save.
- **Recommended correction:** Allow the first save of a new policy and apply the specified defaults.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/CommercialPages.tsx

</details>

<a id="lim-38"></a>
<details><summary>LIM-38 — Harbor sample values prefill new customers</summary>

- **Current implemented behavior:** Property name defaults to Harbor Court, the checklist defaults to KING departure clean, and several empty states mention Harbor.
- **Expected functional behavior:** Forms and messages describe the current customer's records.
- **Known defect or limitation:** A new customer sees another demonstration customer's names.
- **Recommended correction:** Leave new-record fields empty and use the current business name.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/HotelPages.tsx, src/pages/HousekeepingPages.tsx

</details>

<a id="lim-39"></a>
<details><summary>LIM-39 — Adding a module to an active workspace</summary>

- **Current implemented behavior:** An active workspace cannot be replaced by a template or blank start. Open proposed changes opens the builder, where a module can be added and activated. Readiness then reports Configuration changed after activation if new checks fail, while the workspace stays Active.
- **Expected functional behavior:** Later entitlement is recorded on SCR-A03 and activated on SCR-A11. The post-activation readiness rule is a labeled proposal.
- **Known defect or limitation:** The rule for re-validating an already active workspace is undecided.
- **Recommended correction:** Approve a post-activation readiness rule.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/readiness.ts

</details>

<a id="lim-40"></a>
<details><summary>LIM-40 — Deactivating a module also clears its submodules</summary>

- **Current implemented behavior:** Deactivating MOD-031 removes its active submodules. Reactivating MOD-031 does not restore SUB-0046.
- **Expected functional behavior:** Reactivating MOD-031 restores clock events only when SUB-0046 is also active (SCR-A16).
- **Known defect or limitation:** The administrator must also reactivate SUB-0046.
- **Recommended correction:** State this in the deactivation dialog or restore previously active submodules.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/activation.ts

</details>

<a id="lim-41"></a>
<details><summary>LIM-41 — Administrative permissions cannot be delegated through the role editor</summary>

- **Current implemented behavior:** The role editor matrix offers attendance and hotel permissions only. core.tenant.configure, core.user.create, core.role.manage, and core.module.configure cannot be placed on a role from that editor.
- **Expected functional behavior:** Tranche B section 5 mentions a later administrator. The reviewed sources do not define a separate Business Administrator actor or the delegation flow for one. This requirement is missing.
- **Known defect or limitation:** Business administration on a new tenant stays with the first administrator.
- **Recommended correction:** Define whether a business-level administrator exists and which administrative permissions can be delegated.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="lim-42"></a>
<details><summary>LIM-42 — A workspace with only shared services cannot onboard an employee</summary>

- **Current implemented behavior:** Readiness passes when only MOD-048, MOD-049, MOD-050, and MOD-057 are active and a site exists. People requires a property and Attendance setup requires MOD-031, so no employee can be created.
- **Expected functional behavior:** The reviewed sources describe attendance and hotel workspaces. A shared-services-only workspace has no defined operational outcome. This requirement is missing.
- **Known defect or limitation:** The workspace can be activated, but no operational user can be invited.
- **Recommended correction:** Require at least one business module before readiness, or define the intended outcome for this configuration.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/readiness.ts, src/store/hotel.ts

</details>

<a id="lim-43"></a>
<details><summary>LIM-43 — Site manager correction link is refused</summary>

- **Current implemented behavior:** Review on Attendance exceptions opens /corrections/:id, which requires attendance.correction.approve. The Property / Site Manager does not hold that permission.
- **Expected functional behavior:** The stakeholder guide lists Attendance exceptions for the Property / Site Manager. Whether that actor may decide corrections is not defined. This requirement is missing.
- **Known defect or limitation:** The Review link leads to 403 Forbidden.
- **Recommended correction:** Open a read-only correction view for the site manager or hide the Review link.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/SitePages.tsx, src/auth/access.ts

</details>

<a id="lim-44"></a>
<details><summary>LIM-44 — Operational dashboard cards lead to unavailable modules</summary>

- **Current implemented behavior:** An operational session uses the employee dashboard, which shows Open tasks, Next meeting, and Requests. Those modules are not part of a newly onboarded tenant and their routes are refused without the matching permissions.
- **Expected functional behavior:** The first authorized dashboard shows the work allowed by the user's role (stakeholder guide primary user journey; SCR-A16).
- **Known defect or limitation:** New operational users see cards that open forbidden pages.
- **Recommended correction:** Show only dashboard cards supported by active modules and the user's permissions.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/DashboardPage.tsx

</details>

<a id="lim-45"></a>
<details><summary>LIM-45 — Configuration authority on a second business</summary>

- **Current implemented behavior:** When the first administrator already holds a configuration role in another business, the property.configure allowlist grant is not applied in the new business. A configuration role must be created and assigned in that business.
- **Expected functional behavior:** Configuration grants apply to the business in which they were assigned (Tranche B section 5).
- **Known defect or limitation:** Apply setup allowlist alone does not unlock Property setup on a second hotel business.
- **Recommended correction:** Explain on the Roles and permissions page that each business needs its own configuration role.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/onboarding.ts

</details>
