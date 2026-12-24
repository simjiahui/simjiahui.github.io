---
title: "TDA Week 2026"
description: "Five days of learning about topological data analysis (TDA) at Tohoku University."
date: 2026-11-20
category: Conferences & Travel
tags: [TDA, workshop, Sendai]
cover: /images/tda-week-2026-group.jpg
coverAlt: "Group photo of TDA Week participants sitting in a lecture theatre at Tohoku University"
sample: false
draft: false
---

From 16 to 20 November, I attended [TDA Week 2026](https://sites.google.com/view/tdaweek2026/home), a workshop on topological data analysis (TDA). It was held at the TOKYO ELECTRON House of Creativity, on Tohoku University’s Katahira Campus in Sendai.

I didn’t present this time, but I learnt a lot!

## Starting (almost) from scratch

TDA uses ideas from topology to study the shape of data. Before this week, I wasn’t familiar with it at all. I only knew a little about persistent homology, barcodes, and such.

Persistent homology looks at features like connected pieces, loops, and holes in data, and keeps track of which ones last as you change the scale. A barcode is a picture of that: each bar is one feature, and longer bars are features that last longer.

## What the week was like

There were lectures by Michael Lesnick and Hideto Asashiba, 14 invited talks, and a poster session. Some talks were very theoretical, while others were about using TDA in materials science and even studying the structure of the universe. The full program is on the [Tohoku Forum for Creativity website](https://www.tfc.tohoku.ac.jp/other-activity/7167.html).

I was really happy to learn so many new things!

## TDA and my own research?

I work on reservoir computing, so of course I started wondering about it. I’m pretty sure there are some interesting ways to use TDA for reservoir computing, right??

One paper I found pretty interesting is [“Topology Structure Optimization of Reservoirs Using GLMY Homology”](https://arxiv.org/abs/2509.11612) by Yu Chen, Shengwei Wang, and Hongwei Lin. GLMY homology is a kind of homology made for directed graphs, and they use it to improve the structure of a reservoir by adding rings to it.

TDA can be used for causal graphs too! I was lucky enough to watch this year’s Fujitsu team at G-RIPS Sendai, my 後輩 (kōhai, or juniors), present their work on this in August. I was on the Fujitsu team in 2025, and [we also worked on causal discovery](/projects/).

If you know of any other nice ways to combine TDA and reservoir computing, please tell me!
