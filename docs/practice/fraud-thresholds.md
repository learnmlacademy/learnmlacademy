# Choose a fraud model with only 60 reviews

A payment team finds 20 fraudulent transactions among 1,000 payments. Model A flags 50 and catches 15. Model B flags 100 and catches 18. Which would you deploy if reviewers can examine only 60 alerts per day?

A catches 75% of the fraud cases and has 30% precision. B catches 90% and has 18% precision. The apparent winner depends on which column you read.

The decision becomes clearer when you ask how the alerts are handled. If 1,000 payments represent one day, A fits the queue. B creates 40 more alerts than the team can review. The totals alone cannot tell you how many of its 18 real cases sit in its highest-scoring 60.

Ask for ranked predictions on a later validation period. Compare the number of fraud cases and the value of losses caught in the first 60 reviews. Check the workload on unusually busy days as well. A smaller number of large losses could matter more than several small ones.

A good closing question for the interviewer is what happens to an alert that misses the review deadline.

## Try it yourself

Imagine all 18 fraudulent transactions flagged by B are ranked first. Now imagine they all appear after position 60. Both rankings fit the original totals. The first catches 18 cases within capacity and the second catches zero. This is why the interviewer needs a ranked sample.

[Practice explaining threshold decisions](https://www.learnmlacademy.com/blog/ml-interview-prep-guide) · [All practice guides](../../README.md#practice-guides)
