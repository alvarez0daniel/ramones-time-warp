# Ramone’s Time Warp

*November 28, 2026 · Eureka, California*

Roz and I met up at Ramone’s for coffee at 11 in the morning on our third date. By the time we said goodbye it was 8 that night.

What’s funny is I went into that date pretty convinced I was going to tell her I thought we should just be friends. I’d already spent a good amount of time trying to figure out how I was going to keep this woman in my life while simultaneously talking myself out of dating her.

Anyway, we sat outside a coffee shop for nine fucking hours.

I got home and already wanted to see her again.

## How this started

I wanted to make Roz a little GIF of the two of us sitting outside Ramone’s drinking coffee. Somewhere along the way I got pretty particular about the fact that her Yaris is a two-door and the bike needed to be facing the other direction. Also, apparently her car is Galaxy Silver. I could’ve sworn it was blue.

The part I really wanted to get across was how little sense I had of how long we’d been sitting there. I figured it’d be funny if you could watch the sun go down, the lights come on at Ramone’s and the sun come back up again and we’d still be in the middle of the same conversation.

That’s what the **Time Warp** button does. The page starts at whatever time it is where you are. Hit the button and a whole day goes by in 24 seconds. Hit it again to go back to your local time.

I looked up [the moon over Eureka that Saturday](https://aa.usno.navy.mil/api/rstt/oneday?date=2026-11-28&coords=40.8,-124.16&tz=-8). It was a waning gibbous, about three quarters lit. So when you hit Time Warp, every night you get the moon from November 28.

One more detail I had to get right was Roz’s [big silver hoops](docs/js/hoops.js). When she raises her coffee or gestures, her sleeve gets in the way of one of them.

## The letter

I ended up writing Roz a letter about that afternoon. And since I’d already gone through the trouble of putting a coffee shop on the internet, I figured I might as well have somebody deliver it.

Watch the little frog come in from the left. He walks behind the bike, disappears behind me for a second, then pops out between us. Once he delivers the letter, tap the envelope or the red mailbox to read it. Reload the page if you missed him. If you have reduced motion turned on, the letter’s already there.

The little red cup in the browser tab is the one we’re both holding when we raise our coffee.

## A few things I got hung up on

I spent a surprising amount of time trying to keep my shirt attached to my shorts.

Moving individual parts of the cats around got a little weird when they laughed. Here’s what the animation ended up using instead.

![Daniel’s five coffee poses](docs/assets/daniel.png)
![Roz’s five coffee poses](docs/assets/roz.png)

Each of us has five poses and a [sequence of 22 beats](docs/js/settings.js). Every 410 milliseconds the animation picks the next pose for each of us. We both raise our cups on beat 12. There’s a [test](tests/scene.test.js) for that.

The bike was another one. It’s part of the background, so anything drawn over that image ends up in front of the bike. I wanted the frog walking down the sidewalk behind it. If you’re wondering why there are so many coordinates at the bottom of [mail.js](docs/js/mail.js), that’s the outline of the bike and the rack. The gaps let the original artwork show through as he walks by.

Then I noticed he was floating over the planter.

His feet are a little lower now.

When I tried it on my phone I realized I was standing in front of the mailbox. So I moved it right between us and gave the mailman a longer walk. It takes him about six and a half seconds to deliver the letter. He also walks three times faster during Time Warp. The [clock](docs/js/clock.js) keeps track of how much ground he’s covered so he can pick up the pace halfway through a delivery and slow back down without skipping a step. The envelope speeds up with him. The two of us keep talking at our usual pace.

The letter itself stays still. I like the pixel lettering, but I also know how long that letter is. So the greeting and my name use [Pixelify Sans](docs/fonts/pixelify-sans-LICENSE.txt) and the rest uses [Chakra Petch](docs/fonts/chakra-petch-LICENSE.txt).

## Running it locally

I’ve been using this project to get some practice with JavaScript and Git. The site is plain HTML, CSS and JavaScript. The animation runs on Canvas.

With Node.js 22 or newer, run these from the project folder.

```sh
npm test
npm run dev
```

Open [127.0.0.1:8080](http://127.0.0.1:8080). There’s nothing to install. GitHub Pages serves [docs](docs/) from the `main` branch.

If you’re curious about the Git history, the mailman was my excuse to practice branching and merging from the command line. The letter got its own commit. So did the rainbow next to Roz’s name.

## Artwork

I used ChatGPT to help create the pixel art.
