---
title: "Leave a gap"
description: "On how mistakes travel through a folk dance, and what that has to do with my PhD."
date: 2027-05-29
category: Mathematics
tags: [folk dance, echo state networks, reservoir computing]
cover: /images/leave-a-gap.svg
coverAlt: "Drawing of ten folk dancers seen from above, holding hands in a circle with a gap, with a pink leader at one end holding a handkerchief"
sample: false
draft: true
---

In my folk dance club, you can stamp or kick at the wrong time and nothing bad happens. The trouble starts when we have to walk or jump the other way. If everybody changes direction and you don’t, you bump into someone.

When I’m learning a dance, I get through those moments by copying the person next to me. If they go left, I go left, slightly late.

This works very well, as long as the person next to me is right. If they go the wrong way, so do I, and then so does whoever is copying me.

So what happens to a mistake once it gets into a dance? Does it travel through everybody forever, or does it die out?

## Where your next step comes from

Suppose everybody copies the person before them, but only 90% of a mistake gets through each time. The second person has 90% of it, the third has 81%, and after ten copies there’s only about 35% left:

$$
0.9^{10} \approx 0.35
$$

But nobody dances purely by copying. After a few weeks you start to remember the dance yourself. So let’s say your next step is a mix of three things:

- **Habit:** what you were just doing. If you’ve started stamping in the wrong place, you’ll probably keep doing it for a bit.
- **Your neighbor:** what the person before you was just doing.
- **Your memory:** what the step is actually supposed to be.

Call the amount of habit *a* and the amount of copying *b*. Whatever is left over, 1 − *a* − *b*, is how much you really remember. If *x* is the size of each person’s mistake, then on the next beat, dancer *i* has

$$
x_i(t+1) = a\,x_i(t) + b\,x_{i-1}(t)
$$

Your memory of the real step doesn’t appear in the equation, because it adds no mistake at all. The more you remember, the smaller *a* and *b* are.

## Don’t join the ends

Some of our dances are in a closed circle, where everyone is holding on to two people. But a lot of them are in a chain. It’s shaped like a circle with a gap in it. At one end is the leader, who only holds on with their left hand. At the other end is the tail, who only holds on with their right. The dances usually move to the right, so the leader goes first, and it’s always someone who knows the dance.

That gap matters a lot. Let’s take the worst case, where nobody else remembers anything. Everyone runs on 40% habit and 60% copying, and the first dancer makes one mistake.

I simulated this with ten dancers, once in a chain and once in a closed circle. The little white square is the leader’s handkerchief. We’ll get to that.

![Ten dancers in a chain and ten in a closed circle, seen from above. One mistake, shown in orange, travels along the chain and disappears off the end. In the circle it spreads to everybody and stays at 100%](/images/gap-chain-and-circle.gif)

In the chain, the mistake gets passed along until it reaches the tail. Nobody is copying them, so it falls off the end. After 30 beats it’s gone, even though nine of the ten dancers have no idea what they’re doing.

In the circle, the last dancer is holding on to the first one, so the mistake goes around again. It spreads out until everybody is doing a tenth of it, and then it stays. It isn’t a mistake anymore. It’s just how the dance goes now.

## One number decides

For the circle, you can see why by adding up everybody’s mistakes. Each person keeps *a* of their own mistake and passes *b* of it on to exactly one other person. So on every beat, the total gets multiplied by *a* + *b*:

$$
\text{total}(t) = (a+b)^t \times \text{total}(0)
$$

With 40% habit and 60% copying, *a* + *b* = 1, and multiplying by 1 forever gets you nowhere. But if everyone remembers even a little, *a* + *b* drops below 1. At 0.9, only about 4% of the mistake is left after 30 beats.

![Two circles of ten dancers with the same mistake. Where nobody knows the dance it stays at 100%. Where everybody remembers a little, it fades to almost nothing](/images/gap-two-circles.gif)

The number that tells you how fast things die out in the long run is called the **spectral radius**. You write down who copies whom in a matrix, and the spectral radius is the size of its biggest eigenvalue. If it’s below 1, every mistake eventually disappears. For our two dances it comes out as

$$
\rho_{\text{chain}} = a \qquad\qquad \rho_{\text{circle}} = a + b
$$

Look at the chain: *b* is gone! In the long run, it doesn’t matter how much people copy each other, because everything that gets copied is on its way out the end. Only habit can keep a mistake alive. (In the short run copying does matter, since the mistake still has to get past everybody on its way.)

Close the gap, and *b* is back.

## Looking across

I left something out. You don’t have to copy the person next to you. You can also look up and copy the person opposite you. They’re mirrored, which takes some getting used to, but you can see their feet much better. (My neighbor does have one advantage, which is that they sometimes whisper the next steps to me.)

So let’s split the copying. Out of the 60%, 40% is still your neighbor, and 20% is now whoever is across from you. The leader doesn’t look across, because they already know the dance.

![Two chains of ten dancers with the same mistake. Where dancers only copy their neighbor, it moves along the chain and is gone after 30 beats. Where they also look across, it jumps to the other side and some of it is still there](/images/gap-looking-across.gif)

The mistake doesn’t have to walk around the chain anymore. It jumps straight to the other side, and then it can jump back. Someone near the front can now pick up a mistake from someone near the end, so it no longer just falls off. The spectral radius of the chain goes from 0.4 to about 0.91, and after 30 beats, about 11% of the mistake is still there.

In a closed circle where nobody knows the dance, looking across doesn’t change the spectral radius. It was already 1. But the mistake reaches everybody much sooner: after 8 beats, each dancer has at least a twentieth of it. With only neighbors to copy, that takes 29.

Of course, the right steps can jump across in the same way. That’s why it’s worth looking. You just have to pick someone who knows what they’re doing.

The model also makes this look easier than it is, because it ignores the mirroring. It assumes that when you look across, you copy exactly what you see. In real life, you can copy someone who is completely right and still go the wrong way, because you forgot to flip left and right. So looking across can add new mistakes of its own.

## Echoes

These dancers look a lot like what I study for my PhD.

I work on a kind of neural network called an **echo state network**. It’s a group of simple units that keep passing signals to each other while new input comes in. What each unit is doing now is an [echo of everything that came in before](https://petertino.github.io/web/PAPERS/ESNmc.pdf), and older echoes are quieter. One well-known version connects the units in a single ring, each one listening only to the one before it. It’s called a cycle reservoir, and it’s our closed circle. There’s also a version with [shortcuts across the ring](https://petertino.github.io/web/PAPERS/esn_jumps.pdf), called a cycle reservoir with jumps. That’s us looking at the person opposite.

![Two rings of ten circles joined by arrows. In the first, a cycle reservoir, each circle points to the next one. In the second, a cycle reservoir with jumps, three pairs of opposite circles are also joined by two-way arrows. In both, every circle has a small arrow looping back to itself, labeled habit](/images/gap-cycle-reservoirs.png)

The small loops are habit: each unit also listens to what it was just doing itself. The simplest cycle reservoirs don’t have them, but our dancers do.

These networks only work if they can forget. If you start the network in two different states and give it the same input, [the two should end up doing the same thing](https://technav.ieee.org/topic/echo-state-networks/). It’s like a group of beginners who all start on the wrong foot. Give them a good leader and enough time, and you shouldn’t be able to tell how they started. The usual way to arrange this is to keep the spectral radius below 1.

![Two line charts of the same network started in two different states and given the same input. With a spectral radius of 0.9 the two lines join up and become one. With a spectral radius of 1 they make the same shapes but stay apart](/images/gap-two-starts.gif)

Here I gave the same input to two copies of our circle, and each line shows what one unit is doing. On the left, the two copies forget how they started and become the same. On the right, they react to the input in the same way, but they never get over their different starts.

But you don’t want it too far below 1 either. A network that forgets too quickly can’t use anything it heard a few beats ago, and neither can a dancer. So we usually tune it to be just below 1. That way the network holds on to things for as long as it can, and still lets go of them in the end.

There’s one big difference between our dancers and the real thing. Our model is linear, so if you make a mistake that’s twice as big, everything that follows from it is twice as big too. Echo state networks typically put each unit through a function called tanh:

$$
x(t+1) = \tanh\big(W x(t) + \text{input}\big)
$$

Small signals go through almost unchanged, but big ones get squashed, and nothing can go past 1 or −1. That’s probably more realistic for dancers as well. There’s a limit to how wrong one step can be. It also makes the math harder: the spectral radius is still a good guide, but it doesn’t settle everything the way it does for us here.

## The handkerchief

In belt hold dances, the leader often has a handkerchief in their free hand, and waves it right before we change to a new figure.

This is a very good system. If the change had to be passed from neighbor to neighbor, the tail would hear about it long after the leader had moved on. But everyone can see the handkerchief at the same time. In a network, we’d call that the input: a signal from outside that goes to every unit at once, so nobody has to wait for it to come around.

A closed circle has no front, and nobody has a free hand to wave anything. So if nobody knows the dance, leave a gap.
