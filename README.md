# Evergreen Coffee Co. website

A one-page website for Evergreen Coffee Co. on Evergreen Village Square, San Jose. Plain HTML and CSS with a little JavaScript, no build step, ready for GitHub Pages.

## What's in the folder

| File | What it is |
| --- | --- |
| `index.html` | The whole site: storefront drawing, story, favorites, full menu, the square, reviews, hours and map. The header hides while you scroll down and comes back when you scroll up. |
| `404.html` | Friendly "page not found" page (GitHub Pages uses it automatically) |
| `robots.txt`, `sitemap.xml` | Help search engines find and index the site |
| `assets/` | Logo, favicons and the image shown when the link is shared |
| `menu-board/` | The four TV menu boards (`tv1.html` hot drinks, `tv2.html` cold drinks, `tv3.html` food, `tv4.html` drink slideshow). See "TV menu boards" below. |
| `assets/photos/` | Photos in the town square section, each as small and large WebP plus a JPEG fallback |

## Put it online with GitHub Pages

1. Create a new **public** repository on GitHub, for example `evergreen-coffee`.
2. Upload everything in this folder (keep the `assets` folder as a folder) to the repository's main branch.
3. In the repository, open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/evergreen-coffee/`.

## One find-and-replace before (or right after) you publish

The text `https://YOUR-SITE-URL/` appears in `index.html`, `robots.txt` and `sitemap.xml`. Replace it everywhere with your real address, ending in a slash, for example:

```
https://YOUR-USERNAME.github.io/evergreen-coffee/
```

This makes the search-engine tags and link previews (Facebook, iMessage, etc.) point at the right page.

## Updating prices or hours

- **Prices:** each price appears twice on its line in `index.html`, once as `data-p="5.95"` and once as the visible `5.95`. Change both. The search-engine menu data is built from the page automatically.
- **Hours:** update the hours table in the "Come say hi" section (the `data-open` / `data-close` times drive the "Open now" message), the footer line, and the `openingHoursSpecification` block near the top of the file.

## Accessibility (keep it ADA-friendly)

The site was built and checked against WCAG 2.1 level AA, the standard used for ADA website compliance:
every text color passes contrast, the whole page works with a keyboard (with a visible focus ring), the menu tabs work with arrow keys and screen readers, the page reflows on phones down to 320px wide and at 200% zoom, motion stops after a few seconds and is off for people who turn on "reduce motion", and there's an accessibility contact note in the footer.

When you change things later:
- Give every new photo a short `alt` description (what's in it), or `alt=""` if it's decoration.
- Stick to the colors already in the file for text and backgrounds; they're the ones that passed the contrast check.
- Keep link text meaningful ("See the menu", not "click here").

## Help Google show the shop

- Claim the shop's **Google Business Profile** and add this website address to it. That does more for local search than anything on the page itself.
- In **Google Search Console**, add the site and submit `sitemap.xml`.
- If you use a custom domain, add it under Settings → Pages and update `YOUR-SITE-URL` to match.

## TV menu boards

The `menu-board` folder holds the menu for the TVs. Boards 1 to 3 go side by side from left to right; board 4 is the drink slideshow:

| TV | Address (after the site is on GitHub Pages) | Shows |
| --- | --- | --- |
| Left | `https://YOUR-SITE-URL/menu-board/tv1.html` | Something hot: espresso drinks, coffee, hot chocolate and tea, add-ons |
| Middle | `https://YOUR-SITE-URL/menu-board/tv2.html` | Something cold: iced drinks, frappes, smoothies |
| Right | `https://YOUR-SITE-URL/menu-board/tv3.html` | Something to eat: breakfast sandwiches, sandwiches, bagels, pastries |
| Board 4 | `https://YOUR-SITE-URL/menu-board/tv4.html` | Slideshow: Top Drinks, Matcha Series, Fruit Refreshers, Vietnamese Coffee Series |

**Setting up each LG TV:** open the **Web Browser** app, type the address, then press **OK** on the remote once: the menu goes full screen and the browser's thin grey bar disappears. Press OK again after the TV restarts or the page reloads. In the TV settings, turn off the screen saver and any "auto power off" or energy-saving timer so the menu stays on all day.

**Changing prices:** every price for the TVs is in `menu-board/board.js`, in one list near the top. Change it there and upload the file; the TVs reload on their own within 15 minutes. (The website menu in `index.html` and the printed table menu are separate, so update those too.)

**Board 4 slideshow:** each slide stays up for 30 seconds. To change that, open `menu-board/tv4.html` and edit the number in `data-seconds="30"`. Its prices are in `board.js` too, in the `drinks` list; drinks that are also on boards 1 and 2 share the same price. Its pictures are in `menu-board/drinks/`.

**Adding your own photos:** put JPG photos in `menu-board/photos/` with these names, about 1200 pixels wide. Each one replaces its drawing automatically. The two slideshows fade to the next picture every 6 seconds.

| File name | Where it shows |
| --- | --- |
| `hot-1.jpg`, `hot-2.jpg`, `hot-3.jpg` | Left TV, bottom right: Café Latte, Mocha, Chai Tea Latte (photos added) |
| `cold-slide-1.jpg`, `cold-slide-2.jpg`, `cold-slide-3.jpg` | Middle TV slideshow under the frappes: Iced Vietnamese Coffee, Thai Iced Tea, Cold Brew (photos added) |
| `smoothie-1.jpg`, `smoothie-2.jpg` | Middle TV, under the smoothies: Mocha Frappe, Malibu Smoothie (photos added) |
| `food-breakfast-plate.jpg`, `food-slide-2.jpg`, `-4`, `-5`, `-6`, `food-tuna.jpg`, `food-blt.jpg`, `food-ham-egg-cheese.jpg` | Right TV slideshow under the omelettes: Breakfast Plate, Ham, Egg & Cheese Bagel, Nova Lox, Pastrami & Swiss, Veggie CC & Avo, Tuna, BLT, Ham, Egg & Cheese Croissant (photos added) |

To change a caption, or add a fourth picture to a slideshow, edit the `PHOTOS` list in `menu-board/board.js`.

The boards are drawn at 1920 x 1080 and scale to fit any TV. They shift by a couple of pixels every 10 minutes so nothing burns into the screen.
