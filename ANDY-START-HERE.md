# Andy — start here 👋

This is your website. This page explains everything you need. You don't need to
understand any code.

---

## The three buttons

In this folder there are three files with numbers on them. Double-click them.
That's it — that's the whole system.

### 1️⃣ `1-PREVIEW-WEBSITE.bat` — *"let me see it"*

Opens your website on **this computer only**, so you can try things out.
Nobody else can see it. Nothing goes live.

- A black window opens. **Leave it open** while you work.
- Your browser opens at `http://localhost:3000`.
- Change something, save the file, and the browser updates on its own.
- When you're done for the day, just close the black window.

> First time you run it, it takes 2–3 minutes to set itself up. After that it's
> about 10 seconds.

### 2️⃣ `2-PUBLISH-CHANGES.bat` — *"put it live"*

Sends everything you've changed to the real website.

- It shows you which files changed.
- It asks what you changed — type a few words, e.g. *"added new Windsor photos"*.
- Roughly 1–2 minutes later it's live on hallslandscape.co.uk.

### 3️⃣ `3-UNDO-MY-CHANGES.bat` — *"I've broken it"*

Puts everything back to how it was when you last published. Your safety net.

You have to type `YES` to confirm, because it does throw away unpublished work.

---

## The golden rule

**Preview first, publish second.**

Always look at it with button 1 before you use button 2. If it looks right in the
preview, it will look right live.

---

## You genuinely cannot break the website

Every version you publish is saved forever. Nothing you do on this laptop can
permanently damage the live site. Worst case, Matthew rolls it back in about
30 seconds.

So experiment. Try things. That's how you'll learn it.

---

## Where things live

You'll spend nearly all your time in one folder: **`src`**.

| I want to change... | Open this file |
|---|---|
| The homepage | `src/app/page.tsx` |
| Resin driveways page | `src/app/services/resin-driveways/page.tsx` |
| About us | `src/app/about/page.tsx` |
| Contact page & form | `src/app/contact/page.tsx` |
| Areas you cover | `src/app/areas/page.tsx` |
| Top menu bar | `src/components/Header.tsx` |
| Bottom of every page | `src/components/Footer.tsx` |
| Big image + calculator at the top | `src/components/HeroWithCalculator.tsx` |
| Your prices in the quote calculator | `src/components/ResinEstimateCalculator.tsx` |

### Adding photos

1. Drop the image file into the `public/Images` folder.
2. In the page you want it on, find a line that looks like
   `src="/Images/something.jpeg"` and change the name to your new file.

⚠️ **Please shrink photos before adding them.** Straight off a phone they're
around 5MB each, which makes the site slow — and Google pushes slow sites down
the rankings. Aim for **under 400KB**. [squoosh.app](https://squoosh.app) does
this free in your browser: drop the photo in, drag quality to about 75, download.

---

## Changing words

Text sits between the `>` and `<` symbols. To change the headline, you only touch
the words:

```
<h2>Recent Transformations</h2>          ← before
<h2>Our Latest Driveways</h2>            ← after
```

Leave everything else exactly as it is. If you delete a `<` or `>` by accident,
the preview will show an error — press `Ctrl+Z` to undo, or run button 3.

---

## Getting help

Claude Code is built into VS Code on this laptop. Press `Ctrl+Esc` and just ask
in plain English:

- *"make the phone number bigger on mobile"*
- *"add a new page for patios, copy the style of the fencing page"*
- *"change all the prices to £95 per square metre"*
- *"why does the preview show a red error"*

It reads your site and makes the change for you. You still preview it (button 1)
and publish it (button 2) yourself.

---

## How it all connects

```
You edit a file on this laptop
        ↓
2-PUBLISH-CHANGES.bat
        ↓
GitHub  (stores every version, forever)
        ↓
Vercel  (builds it and puts it online, ~1-2 min)
        ↓
hallslandscape.co.uk
```

---

## When something's wrong

| What you see | What to do |
|---|---|
| Red error in the preview | Press `Ctrl+Z` in VS Code to undo your last edit |
| Preview won't start | Close the black window, run button 1 again |
| Publish failed | Your work is safe. Screenshot the window, send to Matthew |
| Site looks wrong but preview looked fine | Wait 2 minutes, then hard-refresh with `Ctrl+F5` |
| Totally stuck | Run button 3, start again |

---

## Things Matthew still needs to set up

- [ ] Your GitHub sign-in on this laptop (so publishing works)
- [ ] `GEMINI_API_KEY` — makes the AI driveway photo tool work
- [ ] Google Business Profile — the single biggest thing for local ranking
- [ ] Google Search Console — so you can see what people search to find you
