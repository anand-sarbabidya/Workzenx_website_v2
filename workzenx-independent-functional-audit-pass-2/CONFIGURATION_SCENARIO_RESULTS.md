# Configuration scenario results

Each clean scenario reused the local tenant reference TNT-2002 and business reference BUS-1001 after a fresh clean start. Those references are not the Cedarline customer from the completed hotel journey.

Evidence: `evidence/configuration-scenarios.json`, `evidence/entitlement-retry.json`, `evidence/hillside-entitlements.json`, `evidence/entitlement-second-grant.json`, `evidence/builder-supplement.json`, `evidence/role-retry.json`.

Entitlement, activation, membership, account status, and permission were checked as separate facts where the run stored them.

## A. Attendance-only customer from scratch

Result: Pass for onboarding and activation, with a copy defect.

Northbank Attendance reached tenant ACTIVE. The recorded entitlement included MOD-031, MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057. The first administrator was ACTIVE and the stored credential was a hash. Membership for `adm-tnt-2002` was ACTIVE. Business Northbank Time was Attendance only. Site NBK1 was created. Activated modules were MOD-048, MOD-049, MOD-050, MOD-057, and MOD-031. SUB-0046 was active.

The ready page still said Attendance stays unavailable because Attendance was not entitled. That sentence is BUG-011. Returning sign-in landed on `/onboarding/ready`.

An earlier registration without MOD-052 and MOD-053 was refused with the generic message “Please correct the highlighted fields.” The review step can say shared services are included where required when no MOD-00 module is selected. That is BUG-015.

## B. Hotel customer with Attendance enabled

Result: Pass for entitlement and draft inclusion flag. Hotel room activation was not repeated.

Lakeside Hotels reached tenant ACTIVE. The recorded entitlement included the hotel modules, MOD-031, and the shared services. The first administrator was ACTIVE with a hashed credential. The script recorded that Attendance was included in the draft. The stored draft list was MOD-001 through MOD-006, MOD-049, and MOD-050. That stored list does not itself show MOD-031. Full room activation was not repeated. Cedarline remains the completed hotel lifecycle. The ready page also said Attendance stays unavailable.

## C. Hotel customer without optional Attendance

Result: Pass for entitlement. Clock refusal was not proven for an employee.

Hillside Hotels reached tenant ACTIVE. The recorded entitlement included hotel modules and shared services and did not include MOD-031. The clock check ran as the first administrator. That actor’s shell is company setup, and `/clock` is not the employee clock. The stored excerpt does not establish an employee clock refusal.

## D. Blank workspace with manually selected modules

Result: Pass.

A blank draft saved MOD-048, MOD-049, MOD-050, and MOD-057. Activated modules stayed empty.

## E. Template-based configuration

Result: Pass for template application. Modules were not activated.

The hotel template was applied after the replace-draft confirmation. The draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. Attendance was omitted. MOD-048 and MOD-057 were also absent. Activated modules stayed empty.

## F. Existing customer adding an eligible module

Result: Pass after a later grant. The first automated attempt failed because MOD-031 was not yet published on Hillside.

After MOD-031 was published and granted, the page said “Module entitled. It is not active.” ENT-2002 gained MOD-031. Activated modules stayed MOD-049 and MOD-050. Entitlement and activation remained separate.

## G. Removing and restoring an eligible submodule

Result: Incomplete on Hillside. Not classified as a confirmed Hillside product failure.

The Hillside continuation could not activate MOD-048, MOD-052, MOD-053, MOD-057, or MOD-031 at that moment. MOD-049 and MOD-050 were active. SUB-0046 deactivation was not reached.

Harborline supplementary checks, labeled as fixture testing, did complete the submodule path. SB-01 kept SUB-0046 inactive after refresh. SB-02 refused employee clock-in. SB-03 kept 32 historical attendance records. SB-04 restored SUB-0046 and the clock control. Those fixture checks are not clean-journey completion.

WF-69 also recorded that deactivating SUB-0046 stored `activeSubmodules` as an empty list and SUB-0047 was no longer listed. Correction access after that change was not retested.

## H. Attempting to remove a mandatory dependency

Result: Pass.

MOD-049 stayed selected and locked because MOD-001 requires it.

## I. Multiple businesses with different configurations

Result: Pass for different business types. Cross-business record isolation was not fully proven.

Hillside Hotel `bus-qmvc8tb57v` and Hillside Attendance `bus-z8hid01ixx` exist with different types. At the stored check, the hotel business listed only MOD-049 and MOD-050, and the attendance business listed no activated modules. SB-05 remains Requires additional evidence.

## J. Custom role assignment and subsequent removal

Result: Assignment succeeded on the Harborline isolated fixture. Removal was not available.

The role retry created Audit Clerk Two, sent the invitation, accepted it, and assigned role `role-p55emjmbwb`. The grant became effective. Sign-in landed on `/reservations`. `/clock` was refused. Harbor reservation wording was present. No remove or unassign control was found. The employee picker did not select HL-016; the created account stayed linked to `emp-01`. That picker miss is an audit limitation unless a later check shows the employee cannot be selected.

This fixture result is not completion of the clean customer journey.

## Related checks

ROLE-X07: the Hillside tenant was SUSPENDED. Sign-in failed and no session was stored. The tenant was later restored to ACTIVE for the entitlement retry.

WF-70: the first grant of MOD-031 updated the recorded entitlement and left the module inactive. A later grant of MOD-029 showed the same success message. ENT-2002 still omitted MOD-029. The earlier grant receipt ENT-7r2lf1 then listed MOD-031 and MOD-029. That is BUG-016.

## Solution Builder supplements

`src/test/batch19-builder.test.tsx` was left unchanged.

| Check | Result |
| --- | --- |
| SB-01 Deactivation persistence after refresh | Pass |
| SB-02 Employee clock-in refusal after deactivation | Pass |
| SB-03 Historical attendance record preservation | Pass |
| SB-04 Reactivation and restoration of authorized access | Pass |
| SB-05 Cross-business isolation | Requires additional evidence |
| SB-06 Mandatory and optional dependency behavior | Pass |
| SB-07 Pending offline actions after deactivation | Pass. The queued clock action became FAILED with the inactive-submodule error. |
| SB-08 Navigation and dashboard updates | Pass. The attendance menu disappeared after deactivation. |
