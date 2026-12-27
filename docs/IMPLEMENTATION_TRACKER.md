# Implementation tracker

This tracker records assessed implementation coverage for the current project. Historical V3.5 files are unchanged.

| Screen | Use case | Assessment | Coverage |
| --- | --- | --- | --- |
| SCR-B01 | Property setup for Harbor Court | Implemented in the labeled Harbor scenario. Draft PRP-HBR, activation, and a one-time business date. | `/hotel/properties`, `/hotel/setup` |
| SCR-B02 | Buildings and floors on the existing location records | Implemented. Building A, Floor 2, and Floor 3 reuse the site tree. | `/hotel/locations`, `/organization` |
| SCR-B03 | Accommodation types | Implemented. ACC-KING and ACC-TWIN stay property-unique. | `/hotel/accommodation` |
| SCR-B04 | Room types | Implemented. Capacity may be empty at save. | `/hotel/room-types` |
| SCR-B05 | Physical rooms | Implemented on the existing rooms collection with stable IDs. | `/hotel/rooms`, `/hk/board` |
| SCR-B06 | Amenities | Implemented. Assignment does not change inventory counts. | `/hotel/amenities` |
| SCR-B07 | Occupancy capacity | Implemented. Missing capacity blocks readiness, not type creation. | `/hotel/room-types/:id/capacity` |
| SCR-B18 | Property business date | Implemented as a read-only date with its origin. Night-audit close is not available. | `/hotel/business-date` |
| SCR-B08 | Rate plans, pricing, and packages | Implemented. Draft plans, stay schedules, activation after pricing, and package attachment on an active plan. Zero is stored as a price; V3.5 asked for an amount greater than zero. Overlap is flagged and blocks activation. | `/hotel/rate-plans` |
| SCR-B09 | Availability, restrictions, and sell limits | Implemented. Available inventory is Unknown without a sell limit. Physical rooms are not treated as clean or assignable. | `/hotel/availability` |
| SCR-B10 | Reservation policies | Implemented. No payment is processed. | `/hotel/reservation-policies` |
| SCR-B11 | Property policies | Implemented. HRS-DEC-001 remains Open. Saving a policy does not change a live room. | `/hotel/property-policies` |
| SCR-B19 | Configuration exceptions | Implemented. A rejected sell limit keeps the previous valid limit and opens one exception. An open exception blocks the setup checklist. | `/hotel/exceptions` |
| SCR-B21 | Group inventory policy | Implemented. FEAT-00283. A seven-room preview can refuse without creating a block. | `/hotel/group-policy` |
| SCR-B22 | Minimum person records | Implemented. People are saved without login, payroll, or attendance. EMP-290 stays on the Quay isolation fixture. | `/organization/people` |
| — | Rates and availability calendar | Implemented for this batch. A day inside a longer schedule is not split; the source schedule is the edit path. | `/hotel/rates` |

Open decisions carried forward: the exact property-activation checklist remains Open. Amenity fields and person department are Proposed in V3.5.
