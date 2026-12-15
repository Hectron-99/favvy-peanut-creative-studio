# Favvy Peanut Creative Studio

Build a multi-page business website for "Favvy Enterprises" (brand name shown as "Favvy Peanut" in the hero), a Nigerian business offering five services: small chops & snacks catering, cake making & decoration, hair dressing & styling, makeup & beauty, and acting/entertainment.

PAGES (each with its own route, not one long scrolling page):
- Home
- Services (overview linking to the 5 service pages below)
- Small Chops
- Cakes
- Hair
- Makeup
- Entertainment
- About
- Gallery
- Contact

NAVIGATION:
- No visible menu bar with links. Instead: a plain hamburger icon (three thin lines, no border or box around it) sits at the top-left of every page, directly beside the brand name "Favvy Enterprises" — icon and name always stay on the same line, never stacking, even on mobile.
- Tapping the hamburger slides a panel in from the left edge of the screen (not a dropdown, not full-screen) containing a plain list of all 10 pages above, plus a close (×) button. A dark overlay covers the rest of the page while it's open, and tapping the overlay closes it.
- The menu panel is pinned to the viewport (position: fixed), so it never scrolls away — it always fits exactly within the visible screen.

VISUAL STYLE — modern and open, NOT boxy:
- Background: a clear, medium-dark purple (around #2e0f52), not near-black.
- One single accent color for every button, link, and interactive element: magenta/hot pink (#e6007e). Do not mix in other accent colors for buttons/links.
- Gold (#f5c518) is reserved ONLY for the logo wordmark and the brand name in the hero — nowhere else.
- Headings use a serif display font (like Playfair Display); body text uses a clean sans-serif (like Poppins).
- NO boxed cards with visible borders or filled backgrounds. Services, info blocks, etc. should read as open text blocks separated by generous spacing and thin 1px dividers (rgba white at low opacity) — not framed boxes.
- Photo placeholders (since real photos aren't ready yet): use a soft, borderless gradient tint panel (blend of the magenta and gold at low opacity) with a small uppercase caption describing what photo goes there (e.g. "Photo — decorated cake"). No grey boxes, no hard borders.
- Price placeholders: plain muted text like "Price coming soon" — no boxed badge.
- Footer: starts right after a closing tagline ("Dream it. Book it. Enjoy it.") with a small gap, then the background fades smoothly from the page's purple into solid black. Inside the black fade: the brand name "Favvy Enterprises", then "WhatsApp/Call: 09060216385" below it with generous space above it, and finally a small muted copyright line "© 2026 Favvy Enterprises" near the very bottom.

WHATSAPP CONTACT:
- No large "Book on WhatsApp" buttons anywhere on the page body.
- Instead: one small round floating button fixed to the bottom-right corner of the screen on every page, showing a white WhatsApp icon on a magenta circular background. It stays visible while scrolling (position: fixed) and links to https://wa.me/2349060216385.

CONTENT PER PAGE:

Home: Hero with "Favvy Peanut" in gold serif type, subheading "Your event, catered, styled and remembered.", short intro line about the five services, then an open (non-boxed) grid previewing all 5 services with photo placeholder + title + short description + "See more" link each, a "Why choose Favvy Peanut" section (Quality and customer satisfaction, Creativity and originality, Neatness and professionalism, Affordable and valuable services, Delicious and fresh products, Beautiful cake designs, Excellent beauty services, Passion for entertainment), then the tagline + footer described above.

Small Chops page: Samosa, Puff-puff, Nigerian meat pie, Sausage rolls, Fish rolls, Chin chin, Buns, Doughnuts, Scotch eggs, Coconut candy, Plantain chips, Popcorn, Mini pizza, Mini burgers, Chicken wings, Grilled chicken, Peppered gizzard, Peppered meat, Barbecue, Fish fingers, Sweet potato fries, Yam chips. Mention small-chop packages and food trays for birthdays, weddings, parties, meetings, ceremonies.

Cakes page: Birthday, Wedding, Anniversary, Graduation, Baby shower, Bridal shower, Children's birthday, Corporate, Customized cakes and designs — flavors: Chocolate, Vanilla, Red velvet, Fruit, Buttercream, Fondant.

Hair page: Braiding, Knotless braids, Ghana weaving, Cornrows, All-back hairstyles, Twist hairstyles, Crochet braids, Wig installation, Wig styling, Wig revamping, Hair washing, Hair treatment, Hair packing, Ponytail styling, Natural hair styling, Hair attachment styling, Hair fixing and maintenance.

Makeup page: Birthday, Bridal, Traditional wedding, Casual, Dinner, Photoshoot, Graduation, Party, Natural, Glam, Soft, Stage/theatrical, Creative, Special occasion makeup.

Entertainment page: Acting in movies, Drama/stage performances, Nollywood productions, Short films, Emotional acting, Educational drama, Inspirational storytelling, Theatre performances, Skits/creative videos, Character interpretation, Script development, Social media entertainment, Promotional acting/advertisements.

About page: Mission — "Provide quality services in food production, cake making, hairdressing, makeup and entertainment while building a creative and trusted brand." Vision — "To become a recognised brand known for creativity, delicious products, excellent beauty services and outstanding entertainment." Plus the "Why choose Favvy Peanut" list again.

Gallery page: open grid of photo placeholders (no real photos yet), organized loosely by service.

Contact page: WhatsApp/Call 09060216385 shown prominently, plus the floating WhatsApp icon.

Make it fully responsive/mobile-first, since most visitors will be on phones.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dec14509-ce44-48f7-80ef-28350ed06301).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
