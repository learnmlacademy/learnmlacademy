# Should you roll back before labels arrive?

A classifier has just started serving one in ten requests. Its positive prediction rate is three times higher than the previous rate. Verified outcomes will arrive next week. What would you check in the next ten minutes?

Start by comparing equivalent traffic. The new version might receive more requests from a group with a higher underlying positive rate. If possible, run both models on the same approved sample, without taking duplicate customer actions.

Check how features reach the model. A missing field filled with zero, a currency sent in cents or a changed category mapping can shift predictions even when training went perfectly.

Next, inspect the cost of waiting. If the release is already creating more manual reviews than the team can process, pausing rollout may be justified before final outcomes arrive. Record the condition that triggered the decision and keep a versioned sample for later analysis.

After rollback, ask the running service which version it loaded. Changing a configuration file may leave an old process serving the wrong model.

## Try it yourself

In a local environment, record the active version before you switch it. Check the running API again immediately after the configuration change and once more after restarting it. Save the response from each step so you can distinguish configuration from runtime state.

[Practice version checks and rollback in a FastAPI project](https://www.learnmlacademy.com/projects/model-to-production) · [All practice guides](../../README.md#practice-guides)
