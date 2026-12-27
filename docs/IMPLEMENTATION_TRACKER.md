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
| SCR-B22 | Minimum person records | Implemented. People are saved without login, payroll, or attendance. EMP-290 stays on the Quay isolation fixture. | `/organization/people` |

Open decisions carried forward: the exact property-activation checklist remains Open. Amenity fields and person department are Proposed in V3.5.
