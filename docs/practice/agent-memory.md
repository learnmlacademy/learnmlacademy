# How an assistant can forget a correction

Imagine changing your preferred report format from PDF to HTML. The settings screen confirms the change. A minute later, a background assistant finishes preparing a report, saves the copy of your profile it read earlier and quietly puts PDF back.

The assistant remembered a real preference. Its mistake was believing the preference was still current.

Try giving the record a version number. Both the settings screen and the background job read version 1. The screen saves HTML and the store advances to version 2. Now have the job submit PDF with an instruction to write only if the current version is 1. The store rejects the stale change. The job must read again before deciding what to do.

There are three different checks worth running after that fix.

1. Read the preference as the original user. Expect HTML.
2. Read the same preference key in another user's account. Expect no record.
3. Delete or expire the preference and ask again as the original user. Expect no record there either.

A system that passes only the first check can still reveal another person's data or revive a preference they deleted.

## Try it yourself

Make a small table with columns for reader, starting version, requested write and result. Replay both writes in reverse order. In each replay, exactly one writer should succeed at version 1. The other has to read the current record and decide whether its change still makes sense.

[Try the agent memory exercise](https://www.learnmlacademy.com/learn/agent-memory) · [All practice guides](../../README.md#practice-guides)
