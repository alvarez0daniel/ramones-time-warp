# Ramone’s Time Warp

*October 13, 2026 · Eureka, California*

Going into our third date, I was pretty sure I was going to tell Roz I thought we should just be friends.

I’d already deleted all the dating apps. I didn’t really know what I wanted, and I was ready to stop looking for romance.

We met at Ramone’s for coffee at 11 a.m. Coffee turned into lunch. Somehow, by the time we said goodbye, it was 8 p.m.

When I got home that night, I realized I’d just spent nine hours with Roz and I already wanted to spend more time with her.

I’d catch myself thinking about some joke she’d made and laughing all over again. She’s so naturally funny. I started looking forward to seeing her name pop up on my phone.

I knew I wanted her in my life. In what capacity? At that point, it didn’t really matter to me.

## Why the world speeds up

This started as a GIF of two cats talking over coffee. I kept thinking about how to get nine hours into a little loop. I wanted you to be able to see how much time had passed while we were busy losing track of it.

So I gave the conversation its own clock. Press **Time Warp** and you can watch an entire day go by in the time it takes us to finish a couple of jokes.

## Try it

Open the page and give the sky a second. It follows the time on your device. If the browser can’t read the clock, the scene starts at 11 a.m., right around the time our date began.

Press **Time Warp** and watch the light change on the café. A full day passes in 24 seconds. The gulls fly by, the windows light up, and we’re still standing there with our coffee. Press it again and the sky takes the shortest route back to your local time, easing to a stop as it catches up.

Keep an eye on the roof. There’s one other little guy who gets to take his time.

## Getting the conversation right

I spent a surprising amount of time trying to keep my shirt attached to my shorts.

Early versions moved pieces of each character separately. When one of us laughed, a few pixels around a mouth or a waist would slide out of place. I ended up giving each of us five complete poses.

![Daniel holding coffee, sipping, gesturing, laughing, and raising his cup](docs/assets/daniel.png)
![Roz in the same five poses](docs/assets/roz.png)

Each row is a sprite sheet. Every 410 milliseconds, the animation picks one pose from each row. We each have a separate sequence of 22 beats, so one of us can take a sip while the other is talking. On beat 12 we both raise our cups.

There’s even a test to make sure we never miss the toast.

## How the world speeds up

The trick is giving the scene two clocks.

- **The world clock** starts at local time. It controls the sun, moon, lighting, and how quickly the wildlife moves. During Time Warp, the animals cover ground about 8.5 times faster. Their wings use a slower rhythm so you can still see them flap.
- **The conversation clock** measures elapsed time. It keeps our gestures, laughs, and coffee breaks at the same pace no matter how many sunsets go by. The rooftop penguin borrows this clock too.

Drawing order matters. [The animation loop](docs/js/main.js) paints the world onto a separate canvas, applies the warp effect, then draws the penguin and the two of us on top. That’s why the street can ripple without bending our faces.

The reset has a small wrinkle. If the sky says 11 p.m. and your phone says 1 a.m., the [clock](docs/js/clock.js) moves two hours forward through midnight. Swap those times and it goes two hours backward. The wildlife remembers its recent routes so a squirrel can retrace its steps on the way back.

## Details I wanted to keep

The pale blue two-door Yaris, the gray road bike, Roz’s neon beanie, and my Hawaiian shirt all made it into the pixel art. I even flipped the sun and moon after realizing the view faces north. They rise on the Yaris side and set on the bike side. I took one liberty and kept both arcs visible above the café.

I also wanted the street to reward a second look. The [wildlife code](docs/js/wildlife/) shuffles three squirrel routes and three kinds of birds. A squirrel might pause beside the car or bound across the crosswalk. Stay through dusk and the butterflies give way to fireflies.

## Run it locally

I built this as a way to practice JavaScript, Git, and publishing a small site on GitHub Pages. The site uses HTML, CSS, and the Canvas API. Node runs the local server and tests. There’s no dependency install or build step.

From the project folder with Node.js 22 or newer, run

```sh
npm run dev
```

Open [the local site](http://127.0.0.1:8080). Run `npm test` in a second terminal.

For a quick experiment, change `cycleSeconds` from `24` to `12` in [settings.js](docs/js/settings.js), refresh, and press **Time Warp**. Watch how many sunsets go by between toasts.

The [docs folder](docs/) contains the entire site. To publish it with GitHub Pages, select the `main` branch and `/docs` as the publishing source.
