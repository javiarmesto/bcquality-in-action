[Workshop](../../../README.md) · [Castellano](../../es/02-planning/README.md)

# BRI-02 · Would you approve this plan?

The developer included a functional test. Read it before opening the requirement. What faulty implementation could pass it?

## Challenge a plan

[al-plan-guidance](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-plan-guidance/SKILL.md) · 20 min · Testing

al-plan-guidance (preview in this workshop) starts with an existing development plan. It looks up applicable practices and proposes constraints, risks and tests. A constraint states what must hold. A test describes how to detect a violation. Preserve the original draft.

**Existing plan → Requirement and guidance → Constraint and test**

## Guided demo

Add Comment currently displays a message. The draft proposes a dialog. Read step 4, decide whether to approve it, then open the ticket. Imagine a user typing a note and choosing Cancel.

[1 · Plan](plan.md) → [Ticket](ticket.md)

- [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143)
- [BRIIncidentCard.Page.al · L207–226](../../../app/src/Pages/BRIIncidentCard.Page.al#L207-L226)
- [BRIIncidentManagement.Codeunit.al · L52–55](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L52-L55)
- [BRIIncidentComment.Table.al · L43–43](../../../app/src/DataModel/BRIIncidentComment.Table.al#L43-L43)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-02.mp4) · [VTT](../../../recordings/BRI-02.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

The agent found SubPageLink on the card. The link already exists. The report was partial. The agent disclosed reading only the first 140 lines of the architect instructions. The cancellation test was proposed only.

</details>

## Checkpoint

What can happen with the current test?

- A. It could pass even if Cancel saved another note.
- B. It proves all earlier comments are unchanged.

## Your exercise

The same customer opens two incidents. Adding a note to the first must leave the second history untouched. A colleague suggests checking only the total number of comments.

1. Start with incidents I1 and I2, each with a note. Record the keys, text, type, author and timestamp.
2. Construct a counterexample with the expected total count and a note on the wrong incident.
3. Write step 5 of the plan to catch the problem on both OK and Cancel. Specify what to compare after reopening both cards.

**Deliverable** · One constraint and two Given / When / Then tests. Leave the dialog unimplemented.

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I check each incident separately.
- [ ] I compare identity and contents as well as counts.
- [ ] I distinguish display filtering from the write path.

[Compare with a solution](solution.md)

Plans help anticipate defects. Once there is a pull request, the author needs to know which line to change and why.

[Next · al-code-review](../03-review/README.md)
