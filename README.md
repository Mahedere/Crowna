# Crowna 👑

> "Your hair, your crown. Never worry about what hairstyle to do next."

Crowna is a personalized hairstyle planning application that helps women decide what hairstyle to do next. It creates a hair profile based on the user's hair type, texture, length, face shape, and preferences, then generates a recommended schedule of hairstyles.

## Features (MVP)

- **Personalized Hair Profile**: Quick onboarding quiz to determine your hair type, texture, length, face shape, maintenance level, hair goal, and porosity.
- **Smart Hairstyle Planner**: A calendar view (Current → Next → Upcoming) that suggests styles tailored to you, with dates based on how long each style lasts.
- **10 Options Per Slot**: Don't like the primary recommendation? Browse 10 alternative styles with match scores and reasons.
- **Hairstyle Library**: Browse curated styles with categories like Braids, Natural, Locs, and Protective.
- **At-Home Tutorials**: Step-by-step tutorials with tools, time, and difficulty for styles you prefer to do yourself.
- **Style History**: Automatically tracks your past hairstyles so you know what worked. Rate styles to sharpen future matches.
- **Account**: Sign up after the quiz to save your profile and plan. Accounts and data are stored in the browser in this web build.

## Tech

This build is a dependency-free web app (HTML, CSS, JavaScript) so it can be hosted anywhere static files are served, including GitHub Pages. The original Crowna prototype used React Native with Expo and planned a Supabase backend (PostgreSQL, Auth, Storage); connecting a Supabase project later would enable cloud accounts and sync.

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
