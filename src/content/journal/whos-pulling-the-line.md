---
title: "Who’s pulling the line?"
description: "On Bulgarian belt dances, and the math of who should stand where."
date: 2026-11-06
category: Mathematics
tags: [folk dance, synchronization, Kuramoto model]
cover: /images/whos-pulling-the-line.svg
coverAlt: "Drawing of nine folk dancers in a line holding each other’s belts, with a pink dancer at one end waving a handkerchief"
sample: false
draft: false
---

When I was new to folk dancing, my favorite place to be was the middle of a Bulgarian belt dance.

In a belt hold, you hold on to the belts of the people on both sides of you, and they hold on to yours. We’re locked together so tightly that when the line goes right, you go right, whether you were planning to or not. As a beginner, I felt safe there. I could forget what came next and still get pulled in the right direction, with minimal effort.

Please don’t ask me to choose a favorite belt dance, because I can’t. But [Vidinsko](https://www.youtube.com/watch?v=dwqiUGgcm0s) and [Žensko Graovsko](https://www.youtube.com/watch?v=Syy0Bs6pMwM) are two that I love.

## The people at the ends

The pulling has to start somewhere, and in a line it usually starts at the ends. Bulgarian dancers have known this for a long time. Traditionally, [the best dancers stand at both ends of the line and guide everyone between them](https://socalfolkdance.org/articles/folk_dances_of_bulgaria_moreau.htm), waving handkerchiefs in their free hands. The hold is called *na pojas*, “on the belt”, and a straight line of people dancing this way is called *na lesa*.

I study synchronization, so of course I wanted to know if the math agrees.

## A line of nine dancers

I simulated nine dancers in a line, using the Kuramoto model, which is also what’s behind [my folk dance app](https://folk-dance-synchronization-lab.streamlit.app/). Give each dancer an angle θᵢ that says how far they are through the steps, like the hand of a clock. One full turn is one round of the dance. The angle changes like this:

$$
\dot{\theta}_i = \omega_i + K \sin(\theta_{i-1} - \theta_i) + K \sin(\theta_{i+1} - \theta_i)
$$

Here ωᵢ is the pace that dancer i would choose alone, and K is how strongly the belts pull. The two sine terms are the pulls from the neighbors on each side. The dancers at the ends have only one neighbor, so they get only one of those terms.

The important thing about the sine is that it never goes above 1. However far apart two neighbors get, the belt between them can’t pull harder than K.

## Is the middle really safer?

Put one beginner in the line whose natural pace is too fast by δ, and let everyone else have the same pace. If all n dancers manage to stay together, they settle on the average pace, which is δ/n faster than before. So the belts have to slow the beginner down by the rest:

$$
\delta - \frac{\delta}{n} = \frac{n-1}{n}\,\delta
$$

At the end of the line, one belt has to do all of that, and it can pull with at most K. In the middle there are two belts, so they can manage 2K between them. That gives us the largest mistake that the line can fix:

$$
\delta_{\text{end}} = \frac{n}{n-1}\,K, \qquad \delta_{\text{middle}} = \frac{2n}{n-1}\,K
$$

The middle is exactly twice as forgiving. For nine dancers, the limits are 1.125K at the end and 2.25K in the middle. Here is what happens to a beginner in between, with δ = 1.6K. The clocks show each dancer’s angle.

![Animation of two lines of nine dancers in a belt hold. In the top line, the beginner is at the end and keeps falling out of step. In the bottom line, the same beginner is in the middle and stays with the group.](/images/line-beginner.webp)

## Do the ends really matter?

Now let a leader at one end set a pace that is faster than everyone else’s by Δ. To keep up, every other dancer needs a total pull of Δ.

Start from the far end. The last dancer has only one belt, so that belt has to pull with Δ. The next belt has to pull its own dancer and also make up for the one behind, so it needs 2Δ. The one after that needs 3Δ. If there are m dancers behind the leader, the belt right next to the leader has to pull with mΔ, and it can’t do more than K:

$$
m\Delta \le K \quad \Longrightarrow \quad \Delta \le \frac{K}{m}
$$

Any faster than that, and the line falls out of step. So the longer the line, the gentler the leader has to be.

In a line of nine, one leader has eight people to pull, so the limit is K/8. With a leader at each end, there are only seven people in between, and each leader pulls half of them. The limit goes up to K/3.5, which is more than twice as much.

![Two lines of nine dancers, with thicker bars where two dancers pull harder on each other. With one leader, the belt next to the leader carries the whole line. With a leader at each end, the hardest pull is less than half as strong, and the middle barely feels it.](/images/line-two-leaders.png)

In this animation, the leaders speed up by Δ = 0.2K, which is too much for one leader but fine for two:

![Animation of two lines of nine dancers in a belt hold. In the top line, one leader speeds up and the line falls out of step. In the bottom line, leaders at both ends speed up by the same amount and everyone keeps up.](/images/line-leaders.webp)

## How long does it take to fix a mistake?

Suppose everyone has the same pace, but somebody missed a step. When the angles are close together, sin x is almost the same as x, and the model becomes linear. Its solutions are waves along the line that fade away, and the slowest one fades at the rate

$$
4K \sin^2\!\left(\frac{\pi}{2n}\right) \approx \frac{\pi^2 K}{n^2}
$$

The n² is the interesting part. In a line that’s twice as long, a mistake takes about four times as long to disappear. Each dancer only feels the people right next to them, so news travels slowly. I wonder if that’s one reason why so many belt dances are done in short lines.

This is only a model, of course. It leaves out the music, which gives everyone the same beat, and real people also watch, count and panic. But in this model, at least, it makes sense to put the best dancers at both ends and the beginners in the middle.

## Moving to the end

I’ve been dancing for a few years now, and I’m officially considered one of the senior members. These days I like being at the end, because then I’m the one who pulls the line. Haha!

It’s a different job. There’s only one person to hold on to, and nobody on the other side to fix my mistakes. If I go the wrong way, I might take a few people with me.
