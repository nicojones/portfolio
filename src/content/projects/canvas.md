---
title: "Canvas experiments"
summary: "Exploring the HTML <canvas/> element"
description: "Two experiments with the HTML canvas: bouncing balls with real gravity, and a playable pool table."
image: ../../assets/images/canvas/pool.png
imageAlt: "Pool table with a game in progress"
background: "#c0392b"
text: white
order: 6
link: https://github.com/nicojones
---

### Experiment 1 - Gravity

[https://nicojones.github.io/canvas-gravity/gravity.html](https://nicojones.github.io/canvas-gravity/gravity.html)

I started with canvas out of pure curiosity. I had some hours to spare and I decided to invest them in learning this (quite) particular HTML object. I had experimented with gravity (and javascript) in the past but it was very sluggy code, so I decided to try it with canvas; all I knew was that canvas is just... well, a canvas, and only stores pixels. So if you want to animate something they will be nothing but pixels (and you don't have to render all those you wanted to use as confetti.)

After some tries, the bounces appeared to look real. The formula is very easy (linear on x-axis, quadratic on the y-axis) but implementing it in a canvas had a bit of extra tricks up its sleeve:

- the ball position is defined by its center but the center never reaches the side edges, only "position-x + radius" do. Same with the vertical axis.
- Finding the right formula for elastic coefficient
- Bouncing on the sides (and the top)
- Losing friction when rolling

The basics are all we need; We can now bounce balls around

<iframe class="demo" title="Gravity canvas demo" src="https://nicojones.github.io/canvas-gravity/gravity.html?simple=1" loading="lazy"></iframe>

[![Coloured balls bouncing in the gravity experiment](../../assets/images/canvas/gravity.gif)](https://nicojones.github.io/canvas-gravity/gravity.html)

(drag the cursor across the screen, or just tap, to shoot balls)

The rest of it (different gravity settings, colors, options on the side, the hability to shoot it with the force and direction you want...) are just the fine-details, although nonetheless important: They help give the user a sense of control (and are fun to play with)

### Experiment 2 - Billiards

[https://nicojones.github.io/canvas-pool/index.html](https://nicojones.github.io/canvas-pool/index.html)

Shortly after finishing Experiment 1, I decided to investigate further the physics of collisions. And what a better example of collisions than billiards, which even Newton and Hume used for their own cause-effect relation examples.

<iframe class="demo" title="Pool game canvas demo" src="https://nicojones.github.io/canvas-pool/index.html?simple=1" loading="lazy"></iframe>

[![Pool table with the white ball about to break the rack](../../assets/images/canvas/pool.gif)](https://nicojones.github.io/canvas-pool/index.html)

(You can drag the cursor or finger accross the screen to shoot balls)

When two balls collide in billiard, the collision is almost perfectly _elastic_ (no energy loss) but hitting the sides and rolling will eventually slow them down to a halt. All these real-world properties have been replicated, as well as [diagonal collisions](https://courses.lumenlearning.com/physics/chapter/8-6-collisions-of-point-masses-in-two-dimensions/) (not perfectly frontal, which will cause the balls to deviate) in this simulation; it is even possible to score balls by throwing them into holes (when the center of mass enters the hole, the ball is technically _in_).

As extra decoration, the canvas has a styling to look like a real table and it's possible to play with two players and tally the scores.
