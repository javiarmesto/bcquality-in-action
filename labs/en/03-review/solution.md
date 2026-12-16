# BRI-03 · Would you block this five-line PR?

## One possible solution

Request changes in BRISalesSetupExt.TableExt.al, line 11 of the proposed file, field 50901. Hiding a field only changes the UI. CustomerContent classifies the data. The Security article recommends IsolatedStorage for the secret. Does each company have its own account? Pick the scope once that is settled.

For separate accounts, set different dummy values in A and B. Use an internal comparison to check that the background session in A retrieves only A’s value. Repeat in B. Record only pass or fail. For a common account document who may share it and verify rotation affects the agreed scope. This test needs a future implementation.

Checkpoint answer · **B**. The name and type show a design risk. The diff contains no credential.

Evidence · [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12) · [Security](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

[Back](README.md)
