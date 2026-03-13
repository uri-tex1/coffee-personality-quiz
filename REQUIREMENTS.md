# Coffee Personality Quiz — Requirements

## Personality → Coffee Pairings (4 results)

1. **Bold Adventurer** → Double Espresso - "You live for intensity"
2. **Cozy Classic** → Medium Roast Drip - "Comfort in every cup"
3. **Sweet Enthusiast** → Caramel Latte - "Life's too short for bitter"
4. **Zen Minimalist** → Black Coffee, Single Origin - "Simple. Clean. Perfect."

## Result Display

**Single recommendation** — Show only the top personality match with its coffee recommendation. Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

If there's a tie, pick whichever came first in the tally.

## Visual Style

**Warm & Cozy (Style 4)**
- Earth tones, soft gradients, inviting feel
- Serif headings (Lora), sans-serif body (Nunito Sans)
- Colors: warm browns (#3E2723, #8B5A2B), creams (#FFFDF9, #F5E6D3), soft borders (#F0E0CC)
- Rounded cards, soft shadows
- Coffee-shop aesthetic that matches the Basecamp Coffee brand

## Images

Yes — one image per result, stored in `public/`:
- `bold-adventurer.jpg` — intense espresso shot
- `cozy-classic.jpg` — warm coffees with friends
- `sweet-enthusiast.jpg` — latte art on wood surface
- `zen-minimalist.jpg` — clean black coffee, minimal setting

## Icons

Yes — emoji icons next to each answer option to make it feel polished and visual.

## Quiz Questions (5 questions, fun pop culture vibe)

### Q1: Pick a Hogwarts house
- 🦁 Gryffindor — brave and bold → Bold Adventurer
- 🦡 Hufflepuff — loyal and cozy → Cozy Classic
- 🦅 Ravenclaw — creative and curious → Sweet Enthusiast
- 🐍 Slytherin — refined and precise → Zen Minimalist

### Q2: Pick a Netflix binge
- 🗡️ Squid Game — high stakes, high intensity → Bold Adventurer
- 🧶 Gilmore Girls — comfort and charm → Cozy Classic
- 🍰 The Great British Bake Off — sweet and delightful → Sweet Enthusiast
- 🧘 Headspace Guide to Meditation — calm and focused → Zen Minimalist

### Q3: Pick a superpower
- 🔥 Super strength — unstoppable force → Bold Adventurer
- 🛡️ Time travel — relive the best moments → Cozy Classic
- ✨ Shapeshifting — endless possibilities → Sweet Enthusiast
- 👁️ Telepathy — quiet understanding → Zen Minimalist

### Q4: Pick a vacation
- 🏔️ Skydiving in New Zealand → Bold Adventurer
- 🏡 Cabin in the mountains with a fireplace → Cozy Classic
- 🎢 Disney World with all the snacks → Sweet Enthusiast
- 🏖️ Silent retreat on a tropical island → Zen Minimalist

### Q5: Pick a fictional character to grab coffee with
- ⚔️ Indiana Jones — adventure awaits → Bold Adventurer
- 📖 Samwise Gamgee — the loyal friend → Cozy Classic
- 🍫 Willy Wonka — pure imagination → Sweet Enthusiast
- 🧙 Gandalf — wise and mysterious → Zen Minimalist

## Quiz Logic

- Each answer maps to one personality
- Tally up which personality was selected most across all 5 questions
- Show the winning personality with its coffee recommendation and image
- In case of a tie, use the first personality that reached the highest count

## Tech Stack

- Next.js (JavaScript/React)
- Responsive design (works on mobile and desktop)
