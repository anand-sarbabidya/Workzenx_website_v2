# Clean customer-to-hotel journey

This journey is the Pass 2 proof for customer onboarding. The configured Harbor fixture was not used as proof. No business record was written into localStorage to skip an application step.

Evidence: `evidence/clean-journey.json`. Script: `tests/clean-journey.mjs`. Timezone for the run: Asia/Dhaka. The script finished at 2026-12-28 03:00 Asia/Dhaka.

## Result

The fictional customer completed the UI journey through the first authorized hotel operation. The script marked CJ-00 through CJ-36 Pass and recorded `completed: true`. Two observed results still limit what that completion means.

- CJ-34 signed in before role assignment. The landing path was `/`. Opening `/reservations` returned 403 Forbidden. The workspace stayed closed until the role was assigned.
- CJ-36 opened the reservation workspace for Cedarline Court. The page also said to review Harbor reservation context. Creating a reservation stays outside this simulation. No reservation record was created.

## Identifiers

The same records were tracked from registration through the operational sign-in.

| Record | Identifier |
| --- | --- |
| Tenant | `ten-tnt-2002` / TNT-2002 Cedarline Hospitality, ACTIVE |
| Company | `co-epdktsz7ap` Cedarline Hospitality |
| Business | `bus-sy0q5hz98y` / BUS-1001 Cedarline Hotels, workspace ACTIVE |
| Workspace | `ws-ykribkz98y` / WS-BUS-1001 ACTIVE |
| Site | `sit-pfiv86zdxh` / CDL1 Cedarline Court Dhaka |
| Property | `prp-6pheutzr2o` / PRP-BUS-1001 Cedarline Court, ACTIVE |
| Room | `room-32riik08ui` / 201, status UNCONFIGURED |
| Employee | `emp-h14pak199u` / EMP-CL-01 Rafi Chowdhury, ACTIVE |
| First administrator | Farhana Rahman |
| Operational user | `user-rhbxeo1jdi` |
| Reservation clerk role | `role-h9jnvb1dys` |

Credential values and invitation tokens are omitted. The operational user record had a credential field. The value was not recorded.

## Actual order

The application required a different order from the illustrative sequence. Hotel modules could not all be activated before the property, room type, and room existed. MOD-002 needed an Active property. MOD-003 needed a room type. MOD-004 needed a room.

1. Publish the hotel and shared catalog modules, including MOD-048, MOD-052, MOD-053, and MOD-057.
2. Register Cedarline Hospitality and record the entitlement. The tenant started in PROVISIONING.
3. Accept the first-administrator invitation.
4. Activate the tenant.
5. Sign in as Farhana Rahman. The landing path was `/onboarding/ready`.
6. Save the company profile.
7. Create Cedarline Hotels and make it current.
8. Create site CDL1.
9. Apply the hotel template without activating modules.
10. Add MOD-048 and MOD-057 manually. The template draft had omitted them. The dependency review then reported Required MOD-001 through MOD-006, MOD-049, and MOD-050; Optional: None; Missing: None.
11. Activate shared services and MOD-001.
12. Apply the setup allowlist.
13. Create and activate Cedarline Court. The property form default name Harbor Court was overwritten.
14. Activate MOD-002.
15. Create and assign the hotel configuration role. The button and message said Assign to Nadia and Role assigned to Nadia.
16. Configure the building and floor, accommodation, room type, capacity, room 201, and the amenity.
17. Activate MOD-003, grant commercial configuration, save the rate plan, and save a sell limit on business date 2026-12-27.
18. Save reservation, group, and property policies.
19. Activate MOD-004, MOD-005, and MOD-006. Configure housekeeping and the folio charge type.
20. Create employee EMP-CL-01 and mark housekeeping eligibility.
21. Create the reservation clerk role.
22. Resolve readiness, mark ready, and activate the workspace.
23. Invite Rafi Chowdhury and accept the invitation.
24. Sign in while the grant was still pending. `/reservations` returned 403.
25. Assign the role. The grant became effective.
26. Sign in again. The landing path was `/reservations`. The workspace showed Rafi Chowdhury, Cedarline Hotels, Cedarline Court (PRP-BUS-1001), and business date 2026-12-27.

## Differences from the illustrative sequence

- Invitation acceptance and tenant activation happened before company, business, site, and hotel configuration.
- The hotel template did not include every shared service later required for readiness.
- Room setup required a configuration role after the property existed and before room records were saved.
- MOD-002, MOD-003, and MOD-004 were activated only after their prerequisite records existed.
- The operational user could sign in before the role was effective, and the reservation workspace stayed closed until assignment.
- Property activation initialized the business date once to 2026-12-27. The Asia/Dhaka calendar date during the run was 2026-12-28.

## What this journey does not prove

- The Harbor fixture is not evidence that a new customer can be onboarded.
- Configuration scenarios and Harborline workflow checks are separate fixtures.
- Reservation creation was not performed. The workspace states that creating a reservation stays outside this simulation.
- Room 201 remained UNCONFIGURED after creation. Readiness still reached workspace activation.
- Sign out was not visible after the operational sign-in.
