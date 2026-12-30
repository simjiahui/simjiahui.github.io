---
title: "A basis is a way of seeing"
description: "An essay about linear algebra that starts with a dance."
date: 2027-04-29
category: Mathematics
tags: [linear algebra, folk dance, piano]
cover: /images/a-basis-is-a-way-of-seeing.svg
coverAlt: "Drawing of the same pink arrow on two different grids, one square and one diagonal"
sample: false
draft: true
---

People sometimes tell me that pure math is useless. I’ve never really agreed, because I keep finding it in things that have nothing to do with math, and connecting the dots is actually pretty fun. I even made [an app](https://folk-dance-synchronization-lab.streamlit.app/) about how folk dancers fall into step with each other. So this is an essay about linear algebra, and it starts with a dance.

I’ve been folk dancing for a few years now. On my first day, they put me between two senior dancers. When we moved to the right, I copied the person on my right, and when we moved to the left, I copied the person on my left. Step, step, hop, heel-click. As far as I could tell, the dance was made entirely of feet. Luckily, a lot of the moves repeat, so I managed to get the hang of it.

Now imagine watching the same dance from a balcony. From up there you can barely see anyone’s feet. What you see is a circle. It turns to the left, closes in towards the middle, opens out, and turns again. That’s the whole dance, over and over.

It’s the same dance, but you’d never have guessed that from downstairs.

![A looping animation of a circle dance. The camera starts at the dancers' feet, rises to the balcony, where the whole circle turns, closes in and opens out, and then comes back down.](/images/basis-circle-dance.webp)

Mathematicians have a word for a place to stand. It’s called a basis, and if you’ve taken linear algebra, you can probably still recite the definition: a set of linearly independent vectors that spans the space.

What the definition doesn’t tell you is why you’d ever want to switch from one basis to another.

## Vectors and bases

Take a vector v in the plane and choose an ordered basis B = (b₁, b₂). There is exactly one way to write v as a linear combination of b₁ and b₂, and the coefficients are its coordinates:

$$
v = c_1 b_1 + c_2 b_2, \qquad [v]_B = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}
$$

Let E be the standard basis, and let B consist of b₁ = (1, 1) and b₂ = (1, −1). The same v then has two different coordinate vectors:

$$
v = 3e_1 + e_2 = 2b_1 + b_2, \qquad [v]_E = \begin{pmatrix} 3 \\ 1 \end{pmatrix}, \qquad [v]_B = \begin{pmatrix} 2 \\ 1 \end{pmatrix}
$$

![The same arrow drawn on two grids. On the square grid it goes 3 across and 1 up, so its coordinates are (3, 1). On the diagonal grid it goes 2 uphill and 1 downhill, so they are (2, 1).](/images/basis-two-grids.png)

To translate between the two, put the vectors of B into the columns of a matrix P:

$$
P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad [v]_E = P\,[v]_B, \qquad [v]_B = P^{-1}[v]_E
$$

Multiplying by P doesn’t move v. It only rewrites the coordinates of v in B as its coordinates in E.

I run into a change of basis at dance practice, too. We’re given videos to learn from at home, but the dancers in them look mirrored to me. Say a step is a vector (x, y), where x is how far I move to my right and y is how far I move forward. In the video, my right is on the left, so it’s as if the video uses the basis (−1, 0) and (0, 1):

$$
P = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad P^{-1} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} -x \\ y \end{pmatrix}
$$

It’s the same step with a different sign. But I have to flip that sign in my head on every beat, which is why I’d much rather copy the person next to me.

It’s easy to forget that you’re choosing a basis in ℝ², because ℝ² comes with a standard basis. Most vector spaces don’t. The solutions of y″ = −y form a two-dimensional space, and nothing about it tells you whether to use cos x and sin x, or, if you allow complex coefficients, $e^{ix}$ and $e^{-ix}$. You have to pick.

## Why bother changing basis?

Because some things are a mess in one basis and obvious in another.

Take the rule that sends (x, y) to (2x + y, x + 2y). In the standard basis, x and y get tangled together at every step. Apply the rule a hundred times and it gets very messy.

Now switch to B. The rule sends (1, 1) to (3, 3), so everything in that direction gets three times longer. It sends (1, −1) to (1, −1), so that direction doesn’t change at all. That’s the whole rule: triple one number and leave the other alone. In B, our v goes from (2, 1) to (6, 1), then (18, 1), and doing it a hundred times is just multiplying by 3 a hundred times.

In matrix form, with the same P as before:

$$
A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad P^{-1}AP = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}, \qquad A^{100} = P \begin{pmatrix} 3^{100} & 0 \\ 0 & 1 \end{pmatrix} P^{-1}
$$

The entries of the matrix changed, but the eigenvalues, 3 and 1, are the same in every basis. Not every matrix can be made diagonal like this, but many useful ones can.

The rule was always this simple, and we were looking at it from an awkward angle. This is what eigenvectors are for. They’re the directions you should have been looking along all along.

## Another example: piano chords

Eigenvectors also give us one of the most useful bases there is. This time, let the rule be a delay. Record a sound as a list of N pressure readings, and let S be the matrix that moves every reading one step later, with the last one wrapping around to the front.

The eigenvectors of S turn out to be pure waves. A pure wave has a single frequency, like the plain hum of a tuning fork, and its graph is a smooth sine curve. It’s easiest to write one as a complex exponential, which is just a cosine and a sine packed together:

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

The k-th wave fₖ goes through k full cycles over the length of the recording, and it satisfies

$$
S f_k = e^{-2\pi i k / N}\, f_k, \qquad f_k(t) = \frac{1}{\sqrt{N}}\, e^{2\pi i k t / N}, \qquad k = 0, 1, \dots, N-1
$$

In other words, if you delay a pure wave, you get the same wave back, multiplied by a constant. There are N of these waves and they’re linearly independent, so they form a basis. It’s called the Fourier basis, and a piano is a good way to see what it does.

When you play a chord on the piano, what reaches your ear is air pressure going up and down. In the standard basis, the sound is just that long list of pressure readings, and you could stare at it all day without knowing which notes were played.

But every note has its own frequency. Middle C vibrates about 262 times a second, the E above it about 330 times, and the G above that about 392 times. When you play all three together, their vibrations add up to one complicated curve, and that curve is all your eardrum gets.

![Sound waves for the notes C at 262 Hz, E at 330 Hz and G at 392 Hz, and below them the one complicated curve they make when added together, over 30 milliseconds with the overtones left out.](/images/basis-piano-chord.png)

The Fourier basis undoes the adding. It writes the same sound as a sum of pure waves:

$$
x = \sum_{k=0}^{N-1} \hat{x}_k\, f_k
$$

The coefficients are the coordinates of x in the Fourier basis, and the size of each one tells you how much of that frequency is in the sound. Plot the sizes against frequency, and the messy curve turns into a few tall peaks, at 262, 330 and 392. Those are C, E and G, so it must be a C major chord. There will be smaller peaks at multiples of those frequencies too. They’re the overtones, and they’re a big part of why a piano doesn’t sound like a flute.

These are two bases for the same sound. In one, each basis vector is a moment in time. In the other, each one is a pure tone, and changing from the first to the second is the Fourier transform. Neither list contains more information than the other. But each is good at showing you something different. The frequencies tell you which notes were played. If you want to know exactly when you hit the wrong one, you’re better off looking at time.

## Back to the dance

Here is the definition again, written out properly this time. Vectors b₁, …, bₙ form a basis of a vector space V if they satisfy both of these conditions:

| Condition | Formal definition | In plain words |
| --- | --- | --- |
| They span V | For every v in V, there are scalars c₁, …, cₙ with v = c₁b₁ + ⋯ + cₙbₙ | Nothing is hidden from you |
| They are linearly independent | If c₁b₁ + ⋯ + cₙbₙ = 0, then c₁ = ⋯ = cₙ = 0 | You never say the same thing twice |

The second row may need a word of explanation. If some nontrivial combination did give 0, you could solve for one of the vectors in terms of the others, so that vector would only be repeating what the others already say.

A basis, then, is a way of looking that misses nothing and wastes nothing.

You can also fit both conditions into a single map. Any list of vectors b₁, …, bₙ in a real vector space V gives a linear map that turns coefficients into vectors:

$$
T : \mathbb{R}^n \to V, \qquad T(c_1, \dots, c_n) = c_1 b_1 + \cdots + c_n b_n
$$

The list spans V exactly when T is surjective, so every vector has at least one set of coordinates. It’s linearly independent exactly when T is injective, so every vector has at most one. A basis is a list for which T is both, which makes it an isomorphism. Choosing a basis *is* choosing a way to identify V with ℝⁿ, and the coordinates of v are just T⁻¹(v).

This is where math has it better than a real dance, where going up to the balcony means losing sight of the feet. In math, every basis shows you the whole dance. They only differ in what’s easy to see.

I still switch between views when I learn a dance. If the moves repeat, I copy the person next to me. But some dances have no repeats at all, and every figure is new. By the time I’ve copied one, it’s gone. For those, I go back to the videos.

Math is everywhere!!
