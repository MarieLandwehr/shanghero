# ShangHero

An offline-first, *Märchen* × *Breath of the Wild*-inspired mobile Progressive Web App (PWA) for learning Mandarin Chinese with **FSRS** spaced repetition, a 4-stage living forest village, and 4 rotating animated daily quests.

## Features
- **100% Offline-First PWA:** Runs standalone on Google Pixel via Chrome ("Add to Home Screen") with full offline caching (Service Worker + IndexedDB via `Dexie.js`).
- **FSRS-5 Spaced Repetition (`ts-fsrs`):** `Again / Hard / Good / Easy` with interval previews, intra-session miss tracking/re-queuing, and configurable daily new-card cap.
- **Two Shuffled Card Types:**
  - **Characters & Words:** Chinese → English with clickable characters revealing curated component/radical breakdowns & stories, compound word, and example sentence.
  - **Phrases:** English → Chinese (toggleable direction) with clickable word-by-word breakdowns, usage notes, and playable 2-line A/B dialogues.
- **Living 4-Stage Forest Village:** Shifts emotionally from *Sunlit Sanctuary* (lively villagers working, singing, children playing) through *Whispering Dusk*, *Twilight Mist*, and *Looming Shadow* (mystical danger on the horizon as villagers duck indoors).
- **4 Handcrafted Daily Quests (10% Visual Milestones):** *The Bramble Golem*, *Hedgehog-Nibbled Hamlet*, *Awakening the Lantern Tree*, and *Twilight Festival Prep* — complete with full-screen Arrival Cinematics, 10 animated visual beats per quest, Victory Finales, and Village Celebrations.

## Development

```bash
npm install
npm run dev
npm run build
```
