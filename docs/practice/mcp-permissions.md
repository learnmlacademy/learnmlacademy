# Who can use an MCP tool?

An assistant lists a calendar tool that can read availability. A user asks for an empty half-hour next Tuesday. Should the application send the whole conversation to the calendar service?

Sketch the request before writing the integration. The application hosts the assistant and manages the connection. An MCP client asks a server which tools it offers. The server describes a tool and its input schema. The underlying calendar service still decides what the authenticated account can access.

For this question the tool might need a calendar identifier, a date range and a time zone. It has no reason to receive a private conversation about why the meeting is happening.

Now try the same request with an account that cannot read that calendar. A useful test should fail even when the tool was discoverable and the input passed validation. The assistant should explain that it could not check availability. An empty schedule would be a misleading answer.

Run one more test with a read-only account. Finding a slot should never implicitly book it.

## Try it yourself

Write down three separate decisions for a read-only calendar account. Can it discover the scheduling tool, read a permitted calendar and create an event? A successful call to list available tools proves only the first point.

[Trace a tool call through the Model Context Protocol](https://www.learnmlacademy.com/learn/model-context-protocol) · [All practice guides](../../README.md#practice-guides)
