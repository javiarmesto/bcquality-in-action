[Workshop](../../../README.md) · [Castellano](../../es/04-feature/README.md)

# BRI-04 · Who owns the callback?

The shift is ending. Nobody wants two technicians calling the same customer. All you have is a request. What should the extension guarantee?

## Design a feature

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

al-feature-design is experimental. It takes a requirement and a repository and proposes AL objects, state changes and tests. Inspect existing behaviour before designing anything. The team must settle open decisions before turning the proposal into a plan.

**User request → Objects and states → Design and open decisions**

## Guided demo

AssignIncident immediately changes the assignee and records a comment. A handover introduces a gap between requesting and accepting it. Choose a policy and see how it changes the proposed design.

[Ticket](ticket.md)

- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

- A · Only Carmen may accept · [Prompt](prompt-A.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-A.mp4) · [VTT](../../../recordings/BRI-04-A.en.vtt)
- B · Any authorised technician on shift may accept · [Prompt](prompt-B.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-B.mp4) · [VTT](../../../recordings/BRI-04-B.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

In A, Bob tries before Carmen. The server would have to check identity. In B, two sessions compete for an open request. The proposed design permits one successful transition. No handover was implemented or tested.

</details>

## Checkpoint

What does AssignIncident establish today?

- A. It checks that the technician exists and is active.
- B. It already allows a handover to be accepted exactly once.

## Your exercise

Add a new condition. While Carmen has the handover open, David resolves the incident. Carmen clicks Accept on a stale screen.

1. Map the request states. Who owns the callback while the request is open? Decide what happens if nobody accepts.
2. Describe the server check when acceptance follows resolution. Specify what remains in the history.
3. Write two sequences with opposite commit orders. Identify one decision for Support and one pending test.

**Deliverable** · A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I distinguish assignment from acceptance.
- [ ] I specify a server decision for a stale screen.
- [ ] I distinguish my policy from current behaviour.

[Compare with a solution](solution.md)

Choose one decision in your own extension. Write down what you know, the source you can open and the check still outstanding.

[Home](../../../README.md)
