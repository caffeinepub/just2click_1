# Specification

## Summary
**Goal:** Update location availability fields to text inputs and modify LinkedIn ID format in footer.

**Planned changes:**
- Change location available field in employer registration from toggle to text input
- Change location available field in worker registration from toggle to text input
- Update LinkedIn ID in footer from "JASWANTH A.R" to "@JASWANTH A.R"
- Update backend EmployerProfile type to use Text instead of Bool for locationAvailable
- Update backend WorkerProfile type to use Text instead of Bool for locationAvailable

**User-visible outcome:** Employers and workers can manually enter their location availability as free-form text instead of using a toggle switch, and the footer displays the LinkedIn ID with an @ symbol prefix.
