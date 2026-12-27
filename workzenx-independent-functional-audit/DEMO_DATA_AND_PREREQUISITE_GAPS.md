# Demonstration data and prerequisite gaps

Harborline seed counts used at the start of the browser audit included 4 tenants, 16 employees, 18 locations, 9 rooms, 6 housekeeping assignments, 5 work orders, 3 meetings, and 0 hotel properties, room types, rate plans, and amenities. Hotel commercial records belong to the Harbor scenario, not the default Harborline seed.

## Seeded records that supported a journey

- HK-801 and room 801 supported the housekeeping loop.
- WO-5522 and WO-5510 supported facility execution and verification.
- APR-771 and `lv-sumaiya-dec` supported approval.
- LF-0002 supported lost and found.
- EVT-905 and EVT-903 supported integration retry and recovery.
- The configured Harbor fixture supplied 3 rooms, room 204, and Laila’s grant.
- Clean onboarding supplied a draft catalog and published templates Hotel and Attendance only.

## Missing demonstration data

1. Rafiul has attendance record `ar-rafiul-yday` for yesterday and no yesterday roster. Correction approval then recalculated the record without a shift. This is a seed gap and the cause recorded for BUG-007.
2. The default Harborline seed has empty hotel configuration collections. A demonstration of property, room types, rates, and availability must start Harbor or the clean scenario. That is a scenario boundary, and the Harborline hotel screens were not used as proof of hotel setup.
3. A newly created Northline business starts with no site. Readiness correctly reported the site check as failed with “No site” until NL-01 was created. Site creation also required organization structure to be turned on. Those are genuine prerequisites. The first site-create attempt failed because organization structure was still off.
4. Meeting rooms and service-request locations exist in the Harborline seed, but the organizer and employee option lists showed No data. This is incorrect prerequisite enforcement, not missing seed data. See BUG-003 and BUG-004.

## From-scratch path

The clean path created Northline Audit Hotels, activated TNT-2002, saved the company, created Northline City Hotel, created site NL-01, started a blank draft, and applied the hotel template without activating modules. The property page said no property was configured. Property, rooms, rates, readiness activation, and operational invitation were not completed. Those remaining steps are Not tested.

## Cross-business names

Executed isolation checks did not show Harborline room 801 on the new business rooms page, did not show Harborline room 801 on the unconfigured Harbor rooms page, and did not show Harbor room 204 or Harbor Court after switching to River. A broader hardcoded-name sweep across every dashboard count was not executed. No confirmed cross-business name leak is filed from the checks that ran.

## Genuine restrictions observed

- Clean catalog modules start as DRAFT and must be published before registration.
- Registration requires the shared modules. A partial selection was refused in earlier incomplete runs.
- Company save stays disabled until the tenant is Active.
- A plan selection does not activate a module.
- Template apply copies a draft and does not activate modules.
- Reservation creation is outside the simulation.
- Night audit is unavailable. HRS-DEC-001 and HRS-DEC-003 remain open decisions.
