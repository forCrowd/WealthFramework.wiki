[[_Internal]]

# Solution

It seems like the bottleneck in our system is the consumers and their transactions. They are shaping the picture without truly knowing their options.

And here is the experimental ideas part. To resolve this issue, we could use a two-part solution;
* Introducing a tax for all software / intellectual property transactions
* And building a system that is responsible for calculating the tax returns / subsidies

### Introducing a license tax

Tax systems allow us to avoid **Free-rider problem**. It's a social contract for all parties involved. By doing so, we can partially shift the burden from consumers to a centralized system.

### Building a resource allocation system

To be able to convince our stakeholders to accept this new tax, we should be able to build a system that delivers a more efficient result compare to the current one.

Imagine the following case:

In the market, there are two software products, that are completely identical except their licenses. One uses an open source license and the other one proprietary.

To make the case simple, let's assume consumers will be paying 100 money for each product, even for open source version. And this amount also includes our newly introduced tax as 10 money for each transaction.

After two transactions with each products, we would have the following result:
* Open source software: 90 money
* Proprietary software: 90 money
* Collected taxes: 20 money

Now we have 20 money in our pool that we can redistribute. What is going to make the difference is the license itself. We can vote each option based on their benefits. More benefits, higher the score, more money from the pool.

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

With this type of approach, we could create a financial incentive for organizations to share their knowledge and it could be possible to see a transformation in the market, from proprietary to open source licenses.

We could improve our case by studying existing strategies. For example, [Tax incentives for electric vehicles in the EU](https://www.acea.be/publications/article/overview-of-incentives-for-buying-electric-vehicles)

Some quick notes / remarks about the system:
* We are going to cover "Number of sales / usage" parameter at a later stage.
* When actually implementing such a system, ideally we would increase the tax rates gradually, instead of sudden changes. This would give enough time for all parties to adapt themselves.
* "Voting the licenses" option could be open to anyone or to some selected experts.
* Existing licenses may not be the most optimum ones and this process may lead some new type of licenses.

## Roadmap

1. Build a web application that lists all licenses, collects the votes and shows the current and proposed states, so anyone can play and see the results.
2. Create a small fund to actually distribute some money to the registered initiatives, to get a real experience
3. When all reaches to a stable level, contact with experts / policy makers to discuss the possible implementations.
