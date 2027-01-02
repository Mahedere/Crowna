# Crowna 👑

> "Your hair, your crown. Never worry about what hairstyle to do next."

Crowna is a personalized hairstyle planning application that helps women decide what hairstyle to do next. It creates a hair profile based on the user's hair type, texture, length, face shape, and preferences, then generates a recommended schedule of hairstyles.

## Features (MVP)

- **Personalized Hair Profile**: Quick onboarding quiz to determine your hair type, texture, length, face shape, maintenance level, hair goal, and porosity.
- **Smart Hairstyle Planner**: A calendar view (Current → Next → Upcoming) that suggests styles tailored to you, with dates based on how long each style lasts.
- **10 Options Per Slot**: Don't like the primary recommendation? Browse 10 alternative styles with match scores and reasons, balanced across categories so the alternatives stay varied. Match preferences in Account let you ask for more or less of a category, or hide styles you marked "not again" from the 10 options.
- **Hairstyle Library**: Browse curated styles with categories like Braids, Natural, Locs, and Protective.
- **At-Home Tutorials**: Step-by-step tutorials with tools, time, and difficulty for styles you prefer to do yourself.
- **Style History**: Automatically tracks your past hairstyles so you know what worked. Rate styles to sharpen future matches.
- **Hair Care Tracking**: A daily care checklist for your current style that resets each day and shows your progress, plus one-tap wash-day and deep-conditioning logs saved in this browser, with suggested next wash and deep-condition dates based on your style category.
- **Product Shelf**: Keep your own list of hair products you own or want to try, with a type and a short note for each, saved in this browser. Mark shelf products as running low so you know what to buy again. Crowna also suggests product types your shelf is missing for your current style, ready to add to your wishlist in one tap.
- **Saved Salons**: Save salons and stylists you trust with their area, what they do best, and a note; mark favourites so they stay on top. Add a next-appointment date and note (e.g. the style you booked) and clear it once done. Entries are your own, saved in this browser.
- **Creator Styles (prototype)**: Add your own hairstyle in the Library with its category, how long it lasts, maintenance level, your tips, and an optional photo link shown as a thumbnail, and edit or delete it later. Mark favourites so your best styles stay on top, tap Share to copy a style's details (including the photo link) as text you can send to anyone, or tap Duplicate to copy a style as a starting point for a variation. Search your own styles by name, category, or tips as your list grows, or filter them by category with the chips above your list (search and category combine), sort them by favourites, newest, name, easiest upkeep, most worn, least worn, recently worn, not worn for longest (never-worn styles first, to help you rotate), longest-lasting first, or shortest-lasting first (both based on the duration you entered, e.g. "2–3 weeks"; styles with no duration stay last), or tap Favourites only to see just your pinned styles, Never worn to see styles you have not tried yet, Low maintenance only for easy-upkeep styles, or With photo only to see styles with a photo link (all combine with search and category), and tap Clear filters to reset search, category, favourites, never-worn, low-maintenance, and with-photo in one tap. Deleting a style takes two taps, so one accidental tap can't lose it. Tap Wore it to log one of your styles in your History (once a day per style) and see how many times you have worn it and when you last wore it, or that you have not worn it yet. Saved in this browser for now; public posting needs the planned cloud backend.
- **Account**: Sign up after the quiz to save your profile and plan. Accounts and data are stored in the browser in this web build.
- **AI Hairstyle Try-On (n8n-ready)**: Signed-in users can upload a photo, choose a hairstyle, and send it to a free self-hosted n8n webhook workflow for an AI preview. The workflow can call a free hair-transfer route such as a HairFastGAN Hugging Face Space or a self-hosted GPU service; API tokens stay in n8n, not in Crowna.

## Tech

This build is a dependency-free web app (HTML, CSS, JavaScript) so it can be hosted anywhere static files are served, including GitHub Pages. The original Crowna prototype used React Native with Expo and planned a Supabase backend (PostgreSQL, Auth, Storage); connecting a Supabase project later would enable cloud accounts, photo storage, and sync. AI Try-On uses an n8n webhook contract: Crowna sends the photo, hairstyle, reference image URL, color, and prompt as multipart form data; n8n returns an image file or JSON with `imageUrl` / `imageBase64`.

## Run it

Open `index.html` in a browser, or serve the folder with any static host.

## Future Roadmap

- **V2**: Better AI/Rule-based personalization & alternative suggestions.
- **V3**: Hair care tracking (wash days, deep conditioning routines).
- **V4**: Hair product discovery and tracking.
- **V5**: Local salon and stylist discovery.
- **V6**: User-Creator Platform (users post their own styles).

## License

MIT License
