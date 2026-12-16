# BRI-01 · What does “My Open Incidents” count?

## One possible solution

Unassigned New qualifies under both definitions. Unassigned Pending Internal should count but Status = const(New) excludes it. Assigned New and unassigned Closed fail both definitions. For these four synthetic records, the prediction is 1 versus 2.

The Privacy article covers classification and temporary filters. The status discrepancy comes from table 50904. To verify navigation, open the cue in a test company and compare incident IDs without assuming which view opens.

Checkpoint answer · **B**. The article covers classification. Investigate identity in AL and verify it in the session.

Evidence · [BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26) · [Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

[Back](README.md)
