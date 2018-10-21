# Solution

It seems like the bottleneck in our system is the consumers and their transactions. They are shaping the picture without truly knowing their options.

And here is the experimental ideas part; to resolve this issue, we could use a two-part solution;
* Introducing a tax for all software / intellectual property transactions
* And building a system that is responsible for redistributing these taxes

### Introducing a license tax

Tax systems allow us to avoid **Free-rider problem**, we create a social contract for all parties involved. By doing so, we can partially shift the burden from consumers to a centralized system.

### Building a rating / resource allocation system

To be able to convince our stakeholders to accept this new tax, we should be able to build a system that delivers a more efficient result compare to the current one.

Imagine the following case:

In the market, there are two software products, that are completely identical except their licenses. One uses an open source license and the other one proprietary.

To make the case simple, let's assume consumers will be paying 100 money for each product, even for open source version. And this amount also includes our newly introduced tax as 10 money for each transaction.

After two transactions with each products, we would have the following result:
* Open source software: 90 money
* Proprietary software: 90 money
* Collected taxes: 20 money

Now we have 20 money in our system that we can redistribute. What is going to make the difference is the license itself. We can vote each option based on their benefits. More benefits, higher the  score, more money from the pool.

If we want to push organizations to "open source" side, we can give more weight to it, and vice versa. After the votes, we can distribute the taxes back to the organizations based on their license choice.

For example, if the votes are distributed as follows:
* Open source license: 75% rating
* Proprietary license: 25% rating

Then the results would be the following:

* Organization / product that uses "open source license" gets:
  * 20 * 75% = 15 income from the pool
  * 90 + 15 = 105 income in total

* Organization / product that uses "proprietary license" gets:
  * 20 * 25% = 5 income from the pool
  * 90 + 5 = 95 income in total

After distributing the taxes back to the organizations, we made 10 money difference between the products' income. If we can keep doing this for each transaction, the gap will get bigger. Then, we can assume that the organization who prefers proprietary license will change their license choice, pick an open source license, so the amount that they get from the pool will become even.

It is important to note that what we introduce is only a filtering / error correction system, which is different than how we normally use the taxes. We intercept the transaction, correct it and redistribute it back to the same organizations.

You can find a basic prototype below, that shows both "Current" and "Proposed" states:
* When you vote for a license, your changes will be saved with an anonymous account - no cookies, no personal info
* It only shows the distribution of "Collected taxes" (10 money), not the full amounts (100 money)

https://wealth.forcrowd.org/app/sustain2018

Some quick remarks:
* Size of the income that the organizations can get from this pool, should also be determined by their "Sales". This means that we may need new metrics to understand "Number of usage" for software / intellectual properties.
* When actually implementing such a system, we could increase the tax rates gradually, instead of sudden changes.
* "Voting the licenses" could be open to anyone or to some selected experts.
* In open source community, most permissive licenses (MIT) are widely used, but this should not mean that they should be getting the highest score. Our target should be to find the most optimum licenses, not the most popular ones.
