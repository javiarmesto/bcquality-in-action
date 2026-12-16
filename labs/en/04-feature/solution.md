# BRI-04 · Who owns the callback?

## One possible solution

One possible policy keeps David responsible while the request is open. Resolving the incident cancels the request. When accepting, the server rechecks state, identity and authorisation as part of the transition. A late attempt should report resolution without changing the owner or recording an acceptance.

If Carmen commits first, there is one acceptance and one change of owner. Later resolution must recheck permissions and preserve the order of events. If nobody responds, propose a timeout and escalation to a supervisor. Support must agree the policy. The dependent-table article only informs the lifecycle of a possible history table. It cannot settle concurrency.

Checkpoint answer · **A**. The current assignment operation has no open request to accept.

Evidence · [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50) · [Data modeling](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

[Back](README.md)
