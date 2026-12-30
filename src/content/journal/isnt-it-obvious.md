---
title: "Isn’t it obvious?"
description: "On my first math class at university, and why we need proofs."
date: 2027-03-19
category: Mathematics
tags: [proofs, university, books]
cover: /images/isnt-it-obvious.svg
coverAlt: "Drawing of a square made of tiles growing from one tile to sixteen, with each new L-shaped layer in pink"
sample: false
draft: true
---

In my first few classes as a math undergraduate, we were told we wouldn’t need our calculators.

I remember thinking: this isn’t math!!! Where are the fun derivations? Where are the calculations and the number tricks?

I went to high school in Malaysia, where we were never introduced to proofs. Math was something you did to numbers until an answer came out. I was good at that, I liked it, and I had just signed up for years more of it. Now they were taking away my calculator.

## Are you going to list them all?

My very first class was Mathematical Foundations, taught by Dr. Teh Wen Chean. He wanted to show us what a proof was, so he picked something small: an even number plus an even number is always even.

“Isn’t it obvious?” I said, and started listing numbers. 2 + 2 is 4, which is even. You can try other even numbers, and you’ll always get something even.

“But there are an infinite amount of numbers out there,” Dr. Teh said. “Are you going to list them all down? That’s why we need a proof.”

Then he turned to the blackboard. An even number is 2 times some whole number, so call the first one 2*a* and the second one 2*b*. We don’t say what *a* and *b* are. Add them and group:

$$
2a + 2b = 2(a+b)
$$

That’s 2 times a whole number, so it’s even. Odd numbers are one more than an even number, so two of them give

$$
(2a+1) + (2b+1) = 2(a+b+1)
$$

which is even again. An odd plus an even leaves a single 1 with nothing to pair up with, so it’s odd.

It took a few lines, and it covered every whole number there is, including ones too long for anybody to write down. I was so fascinated! My list could have gone on for the rest of my life and still not done that.

Lists can also lie to you. Take *n*² + *n* + 41 and put in *n* = 0, 1, 2, 3. You get 41, 43, 47, 53, which are all prime. Keep going and you’ll keep getting primes, forty in a row. By then I would definitely have said “isn’t it obvious?” Then you try *n* = 40 and get 1681, which is 41 × 41.

## You already know who did it

I absolutely love *The Devotion of Suspect X (容疑者Xの献身)* by Keigo Higashino. Oh, what I would give to read it again for the first time.

Most murder mysteries in the West are whodunnits. This one, like a lot of Japanese ones, shows you the murder near the start, and you know exactly who did it. There’s still almost a whole book left, and I couldn’t put it down, because knowing who did it turns out to be the least interesting part.

A theorem spoils its own ending too. “The sum of two even numbers is even.” There, now you know what happens. The proof is the rest of the book.

The main character of *The Devotion of Suspect X* is a mathematician named Ishigami. When he first meets his physicist friend at university, they talk about a real theorem: you can color any map with just four colors, so that no two neighboring countries have the same color. It was proved in 1976, with a computer checking case after case, nearly two thousand of them. Ishigami isn’t convinced. Most mathematicians today accept that the theorem is true, but you can go through all those cases and still not know why four colors are enough.

## Two proofs of the same thing

Some proofs only tell you that something is true. Others tell you why. Here’s a fact that has both kinds. Add up the odd numbers, starting from 1:

- 1 = 1
- 1 + 3 = 4
- 1 + 3 + 5 = 9
- 1 + 3 + 5 + 7 = 16

They’re all square numbers. We’ve learned our lesson about lists, so we need a proof.

**The first proof** is called induction. Suppose the first *n* odd numbers add up to *n*². The next odd number is 2*n* + 1, and

$$
n^2 + (2n+1) = (n+1)^2
$$

So if it works for one number, it works for the next one. It works for 1, so it works for 2, so it works for 3, and so on forever. Every step is correct, and nobody can argue with it. But if you asked me why odd numbers should have anything to do with squares, I’d have to point at the algebra and shrug.

**The second proof** is a picture. Start with one tile. To grow it into a bigger square, wrap a layer around two of its sides.

![A single tile grows into a six by six square as L-shaped layers of 3, 5, 7, 9 and 11 tiles slide into place](/images/odd-numbers-square.gif)

Each layer needs one tile for every row, one for every column, and one more for the corner. That’s two equal sides plus one, which is always odd, and always two more than the last layer. So the odd numbers are exactly the pieces you need to build a square. Of course they add up to one!

It’s the same case with the same ending. The first proof gets a conviction, and the second one gives you the motive.

## It was obvious, though

Dr. Teh could have started us on something difficult and impressive. He chose a fact that every one of us already believed, so the only thing left to look at was the proof. I can’t think of a better person to teach first years. You could see how much he loved math, and I enjoyed his classes so much.

I still like the calculations and the number tricks. But now when I see a number trick, I want to know why it works.

And for the record, I was right. An even number plus an even number is even, and it is obvious. But now I can tell you why.
