---
title: "Moon blocks and probability"
description: "I asked a god whether I should do a PhD, and then I did the math."
date: 2027-01-18
category: Mathematics
tags: [probability, temples, PhD]
cover: /images/moon-blocks-and-probability.svg
coverAlt: "Drawing of three pairs of moon blocks. The pink pair has one flat side and one round side up, the blue pairs have both round or both flat sides up"
sample: false
draft: true
---

During my master’s, I went to a temple in Taiwan with a question: should I do a PhD, or go to work after I graduate?

I asked the god, and dropped two wooden blocks on the floor. They both landed with their flat faces up, which means the god is laughing at you.

## Two blocks, three answers

We call it *bua buey*. In English they’re usually called moon blocks, because each one is shaped like a crescent moon. One side is flat and the other is round. You tell the god your question, drop both blocks, and look at how they land:

- **One flat, one round:** yes.
- **Both round sides up:** no.
- **Both flat sides up:** the god is laughing. Maybe your question wasn’t clear, or maybe you already know the answer.

![A round woven tray of moon blocks on a metal table. Some are brown wood with Chinese writing and others are painted red. Most show their round side and one shows its flat side](/images/moon-blocks-tray.jpg)

Moon blocks at Ho Sian Tong Temple in Taiping, Malaysia. Photo by [Anandajoti Bhikkhu](https://www.photodharma.net/Malaysia/Ho-Sian-Tong/index.htm), cropped, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

You can ask for a wish, or you can ask a question. I’ve done both.

You even need the blocks to get your fortune. In Japan, when you want an *omikuji* (おみくじ), you draw one and that’s your fortune. At the temples I’ve been to, it takes longer. You shake a container of numbered sticks until one falls out, and then you bua buey to ask whether that’s really the number you’re supposed to get. If the god says no, you put it back and shake again.

When we don’t have the blocks, my family uses two coins. We decide whether heads is the flat side or the round side, and then we throw.

## You can’t carve a luckier pair

Three answers, so a one in three chance of each? Not quite. Call the blocks A and B, and pretend for now that they behave like fair coins. There are four equally likely ways to land, and two of them are a yes: A flat and B round, or A round and B flat. So a yes comes up half the time, and a no and a laugh come up a quarter of the time each.

![Two moon blocks are dropped again and again while three bars count the answers. After 1,000 drops, half are a yes, and no and laughing are about a quarter each](/images/moon-blocks-drops.webp)

But a moon block isn’t a coin. It’s a lump of wood with one curved side, and it might well prefer landing one way. So let’s say each block lands flat side up with probability *p*, whatever *p* is. Then

$$
P(\text{yes}) = p(1-p) + (1-p)p = 2p(1-p)
$$

Here’s where that comes from. If a block lands flat side up with probability *p*, it lands round side up the rest of the time, which is 1 − *p*. To get A flat and B round, both things have to happen, so we multiply: *p*(1 − *p*). The other kind of yes, A round and B flat, has the same chance. Either one will do, so we add them.

Let’s try some numbers. Say your blocks land flat side up 60% of the time. Then the chance of a yes is 2 × 0.6 × 0.4 = 0.48, a little less than half. Here are a few more:

| Flat side up | Yes | Laughing | No |
| --- | --- | --- | --- |
| 50% | 50% | 25% | 25% |
| 60% | 48% | 36% | 16% |
| 70% | 42% | 49% | 9% |
| 80% | 32% | 64% | 4% |

The more lopsided the blocks are, the more often they land the same way, and the fewer yeses you get.

If you wanted more yeses, how would you carve the blocks? Rewrite it a little:

$$
2p(1-p) = \tfrac{1}{2} - 2\left(p - \tfrac{1}{2}\right)^2
$$

It looks worse, but it’s the same thing. If you multiply out the square, the halves cancel and you’re back to 2*p* − 2*p*².

Written this way, you can read the answer straight off. You start with one half, and then you take something away. What you take away is twice a square, and a square is never negative, so the chance of a yes can’t go above one half. The only way to lose nothing is to make the square zero, which means *p* = ½. The further *p* is from ½, in either direction, the more you lose.

So the best you can do is a perfectly fair pair. Make them rounder, flatter or heavier on one side, and you can only lose yeses. I love this. As long as the two blocks match, there is no shape that makes the god agree with you more than half the time.

It also means my family’s coins are perfectly good. A coin is very close to fair, so two coins say yes about half the time, and no matching pair of blocks can do better than that.

## Three in a row

For something important, like a wedding or a house, one yes isn’t enough. People often ask for [three in a row](https://uptogo.com.tw/?p=1717068). With fair blocks, the chance of that is

$$
\left(\tfrac{1}{2}\right)^3 = \tfrac{1}{8}
$$

What if you just kept going until you got your three? On average, it would take 14 drops. To get a run of three, you first need a run of two and then one more yes, and every time you miss, you’re back to zero. The average waits for runs of one, two and three are 2, 6 and 14. Each one is double the last, plus 2.

But if you keep going for long enough, you are certain to get your three yeses in the end, whatever you asked. Then the answer doesn’t tell you anything. Statisticians have the same problem with people who rerun an experiment until it gives them the result they wanted.

The temple has already thought of this. You’re [not supposed to keep dropping the blocks](https://uptogo.com.tw/?p=1717068) until you get a yes, because it’s disrespectful to the god. If the answers aren’t coming, you stop and think about whether you asked a clear question.

## So why was the god laughing?

With fair blocks, there’s a one in four chance of being laughed at.

I also hadn’t asked a very good question. “Should I do a PhD or go to work?” isn’t a yes or no question. Even if I’d gotten a yes, I wouldn’t have known what it was a yes to.

So I changed it. Would I be happier joining the workforce instead of doing a PhD? One flat, one round. Yes!

I could have stopped there. But then I asked it the other way around: would I be happier doing a PhD instead of joining the workforce?

Yes again!!

The chance of two yeses in a row is one in four, and the blocks don’t check whether your questions contradict each other. But suppose the god meant both answers. In math, if *x* is at least as big as *y*, and *y* is at least as big as *x*, there’s only one way out:

$$
x \geq y \;\text{ and }\; y \geq x \quad\Longrightarrow\quad x = y
$$

Perhaps it was the god’s way of telling me that I would be happy either way.

I had gone to the temple hoping that somebody else would decide for me. Instead I got laughed at, was told yes to both, and had to go home and think about it myself.

I chose to do the PhD.
