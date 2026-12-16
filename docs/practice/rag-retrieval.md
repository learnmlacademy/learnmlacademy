# Diagnose a wrong RAG answer

Suppose you build a help desk assistant. Someone asks whether a payment can be refunded after 90 days. The policy explicitly excludes refunds after 60 days, yet the assistant says it lacks enough information.

Before changing the model, print the first five retrieved passages. Look for the rule, its exceptions and the document version. Seeing the word “refund” five times means very little if the cutoff is missing.

If the rule spans a section boundary, try a split that keeps the heading and conditions together. If the right paragraph ranks sixth, retrieve a wider set and rerank it. Save both results so you can see which stage moved the evidence.

Then give the generator the correct passage directly. When the answer is still wrong, review the instructions and how the passage was presented. A different chunk size cannot fix an error on a passage the model already has.

Finally ask about something absent from the policy. A system that answers the refund question correctly should also know when to stop.

## Try it yourself

Record the source identifier, its rank and the sentence that supports the answer. Repeat the question with the relevant sentence removed. An answer that still claims a refund cutoff may be relying on information outside the supplied evidence.

[Compare chunking, hybrid search and reranking](https://www.learnmlacademy.com/learn/advanced-rag) · [All practice guides](../../README.md#practice-guides)
