# Task Overview

The logistics routing module asks a lower-level HTTP client to fetch route quotes for shipments. The configuration module supplies the default service address and reads an optional regional address from the process settings. The client factory receives that address and creates the object used for requests. One quote request sends an origin and destination, then returns the route details or a routing error.

The routing team relies on this suite before every release. Lately its results depend on how it is run: the same commit can go green on one run and red on another, and a reviewer has noticed it can stay green even when routing failures are not reported correctly. The shipped suite and readiness probe run locally, and no provider key is needed.

# Objectives

The objectives in this assessment are open-ended on purpose. Use your skill and judgement to achieve the objectives in the best possible way. Mention your assumptions.

- Make the routing client suite something the release team can rely on before every release.
- Ensure the suite gives confidence that shipments are quoted correctly in all the situations that apply.
- Ensure the suite would catch it if shipments were not handled well when the routing service is unavailable.
- How would you show the suite is now stable? Decide what evidence is enough, gather it, and record it with your assumptions in NOTES.md.

# Helpful Tips

- Run the suite before changing anything, and read the whole output.
- Run single tests, whole files and the full suite separately, and compare what you see.
- Once something passes, change the conditions and run it again before trusting it.
- Keep the production modules unchanged unless you find a real defect in them, and say why if you do.

# How to Verify

- Both URL cases pass alone and as part of the full suite.
- Reversing the URL cases does not change their results.
- Each factory observation contains the address selected by its own case.
- No routing setting or test double remains changed after a case.
- A transport rejection is reported through the real routing module.
