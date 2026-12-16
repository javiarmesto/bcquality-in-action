[Workshop](../../../README.md) · [Castellano](../../es/01-knowledge/README.md)

# BRI-01 · What does “My Open Incidents” count?

An article can explain a field without telling you its value in a running session. Where does the documentation end and the investigation begin?

## Look up a rule

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

al-knowledge searches BCQuality articles for an answer. Open the reference and check its scope. If the agent cannot find an applicable source, keep the question open. A rule about data classification cannot establish the value of a filter.

**AL question → Relevant article → Citation and limits**

## Guided demo

David resolves an incident but the count stays the same. A FlowField calculates a value using CalcFormula. A FlowFilter can supply a temporary condition. First identify the states the formula excludes. Then look for the assignment of the technician filter before CalcFields.

[Ticket](ticket.md)

- [BRIIncidentCue.Table.al · L13–19](../../../app/src/DataModel/BRIIncidentCue.Table.al#L13-L19)
- [BRIIncidentActivities.Page.al · L70–84](../../../app/src/Pages/BRIIncidentActivities.Page.al#L70-L84)
- [BRIIncidentCue.Table.al · L34–38](../../../app/src/DataModel/BRIIncidentCue.Table.al#L34-L38)
- [BRIIncidentStatus.Enum.al · L6–12](../../../app/src/DataModel/BRIIncidentStatus.Enum.al#L6-L12)
- [BRIIncident.Table.al · L95–100](../../../app/src/DataModel/BRIIncident.Table.al#L95-L100)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentList.Page.al · L66–71](../../../app/src/Pages/BRIIncidentList.Page.al#L66-L71)
- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-01.mp4) · [VTT](../../../recordings/BRI-01.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

The first lookup found no citation for the effective filter. Asking about DataClassification surfaced a Privacy article. The rest came from reading the code. Nobody reproduced the issue in David’s session.

</details>

## Checkpoint

What can you substantiate with the Privacy article?

- A. David sees only his own incidents.
- B. A FlowFilter is classified as SystemMetadata.

## Your exercise

Review a different cue. Support wants “Unassigned Incidents” to include every unassigned incident that still needs attention, including those waiting on an internal team.

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

1. Construct four cases. Use unassigned New, unassigned Pending Internal, assigned New and unassigned Closed.
2. For each row, predict whether Support expects it and whether the formula includes it. Point to the line that explains any difference.
3. Design a drill-down check. Compare the incident IDs behind the count with those in the list. State what remains unverified.

**Deliverable** · A four-row comparison and a navigation test. Label conclusions as article, AL reading or pending verification.

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I considered status and assignment separately.
- [ ] I can point to the condition that excludes a valid row.
- [ ] I did not report a runtime result based only on static analysis.

[Compare with a solution](solution.md)

We found a mismatch between a requirement and a formula. How would we catch one when the change exists only as a plan?

[Next · al-plan-guidance](../02-planning/README.md)
