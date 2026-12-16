[Workshop](../../../README.md) · [Castellano](../../es/03-review/README.md)

# BRI-03 · Would you block this five-line PR?

A pull request (PR) proposes where to store an API key. What can you prove by reading the change?

## Review code

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

al-code-review checks AL files or a PR diff against BCQuality rules. State the domain so readers know what was reviewed. A useful finding identifies a line, risk, rule and correction. Explain how you chose its severity.

**PR diff → Security rule → Verifiable review comment**

## Guided demo

The diff shows lines added relative to main. The setup table extension already had a number series field. This PR adds a field for a credential. Look for an actual key value and distinguish a future risk from an incident that has happened.

[Ticket](ticket.md) · [Diff](../../BRI-03.diff)

- [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-03.mp4) · [VTT](../../../recordings/BRI-03.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

The agent advised against storing the key in Text[250]. It also called table 311 global. Javier supplied evidence from the BC 29 symbols and the agent corrected the scope. The presenter supplied that check.

</details>

## Checkpoint

What does the diff show?

- A. An actual key has leaked.
- B. It proposes a text field for a future key.

## Your exercise

The author offers to hide the field on the page, keep CustomerContent and let the job queue read it. Write a follow-up review.

1. Locate the proposed field and explain what each suggested measure protects.
2. Compare a separate provider account per company with one shared account. Which fact would you ask the provider to confirm?
3. Design an isolation test using two companies, two dummy values and a background session. Make no external requests.

**Deliverable** · A PR comment of up to 100 words with a decision, line, source, alternative and open question. Add the test separately.

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I identify the risk without claiming a leak.
- [ ] I distinguish classification, storage and scope.
- [ ] My test checks what the job retrieves without displaying secrets.

[Compare with a solution](solution.md)

A sound recommendation can include a faulty assumption. Next we will make design decisions before any new code exists.

[Next · al-feature-design](../04-feature/README.md)
