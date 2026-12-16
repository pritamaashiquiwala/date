// =========================================================================
//  THE BIRTHDAY EDITION — PERSONALIZATION FILE (config.js)
//  Edit ONLY this file! Works on private GitHub + Cloudflare Pages.
// =========================================================================

window.EDITION_CONFIG = {
  // 1. Cover & Secret Passphrase Gate
  girlfriendName: "My Love",
  senderName: "Pritam",
  editionDate: "December 2026",
  birthdayDate: "2026-12-16T00:00:00+05:30",
  secretCode: "2116", // Set any 4-digit code or secret word (case-insensitive)
  codePrompt: "Enter our secret 4-digit code to unlock this private issue",
  codeHint: "Hint: Try 2116 (change this in config.js)",

  // 2. Magazine Cover Headlines
  issueTag: "SPECIAL PRIVATE ISSUE • COLLECTOR'S EDITION",
  coverHeadline: "The Girl Who Changed Everything",
  coverSubheadline:
    "An intimate birthday issue dedicated to her laugh, her warmth, and the quiet magic she brings into every ordinary day.",
  coverPhoto: "./images/5.jpg",

  // 3. Cinema Filmstrip Reel (Horizontal scrolling movie frames)
  filmstripTitle: "Frames From Our Reel",
  filmstripSubtitle: "Every snapshot with you feels like a scene from my favorite movie.",
  filmFrames: [
    { src: "./images/1.jpg", scene: "SCENE 01", caption: "Where it all quietly began" },
    { src: "./images/2.jpg", scene: "SCENE 02", caption: "The unscripted laughs" },
    { src: "./images/3.jpg", scene: "SCENE 03", caption: "Golden hour perfection" },
    { src: "./images/4.jpg", scene: "SCENE 04", caption: "My favorite company" },
    { src: "./images/5.jpg", scene: "SCENE 05", caption: "Here is to your new year" }
  ],

  // 4. Interactive "365 Reasons / Chapters" Flip Cards
  flipCardsTitle: "Things Only I Notice",
  flipCardsSubtitle: "Tap any card to flip it over.",
  flipCards: [
    {
      frontNumber: "I",
      frontTitle: "The Way You Laugh",
      backText: "When something genuinely catches you off guard, your whole face lights up—and suddenly nothing else in the day matters."
    },
    {
      frontNumber: "II",
      frontTitle: "Your Quiet Care",
      backText: "You remember tiny details people mention once in passing. Loving you feels effortless because you care so deeply."
    },
    {
      frontNumber: "III",
      frontTitle: "Your Presence",
      backText: "Even sitting in complete silence with you feels calmer and better than being anywhere else."
    },
    {
      frontNumber: "IV",
      frontTitle: "Your Strength",
      backText: "The grace with which you handle tough days inspires me more than I ever say out loud."
    }
  ],

  // 5. Typewriter Love Letter (Reveals word-by-word like a live letter being typed)
  letterHeading: "A Note From The Your Man",
  letterDateLine: "Written exclusively for your birthday",
  letterParagraphs: [
    "Happy Birthday, my Cutie.",
    "Instead of a regular card that gets tucked into a drawer, I wanted to print an entire issue about you—because you deserve to be celebrated like the main character you are.",
    "Thank you for every late-night conversation, every random smile, and for making life feel infinitely warmer just by being in it.",
    "May this next chapter bring you peace, big dreams coming true, and endless reasons to smile. I am always in your corner."
  ],
  letterSignoff: "Forever your biggest fan,",

  // 6. Birthday Date Itinerary / Coupon Pass (Interactive Ticket Stubs)
  couponsTitle: "Your Birthday Pass",
  couponsSubtitle: "Tap a pass to redeem it—no expiration date.",
  coupons: [
    {
      code: "PASS • 01",
      title: "Full-Day Food & Dessert Rule",
      detail: "Every meal, coffee, and sweet craving today is 100% your call—zero debate."
    },
    {
      code: "PASS • 02",
      title: "Long Talk & Your Playlist",
      detail: "long conversation and late evening chill, and full control of the music queue."
    },
    {
      code: "PASS • 03",
      title: "One Instant Wish Grant",
      detail: "Redeemable anytime for one spontaneous plan, movie day, or favor."
    }
  ],

  // 7. Vinyl Record Soundtrack (Put your .mp3 in audio/ and set path below)
  // Leave audioFile: "" to hide the vinyl player cleanly.
  soundtrack: {
    title: "Our Birthday Track",
    artist: "Dedicated to you",
    audioFile: "./audio/videoplayback.mp3", // Example: "./audio/song1.mp3"
    coverPhoto: "./images/2.jpg"
  },

  // 8. Final Toast & Secret Postscript
  finaleTitle: "To Your Brightest Year Yet",
  finaleText:
    "Close your eyes, make your biggest birthday wish, and remember how deeply loved you are today and every day after.",
  secretPostscript:
    "P.S. Look at you—another year more radiant, kind, and unforgettable. Happy Birthday! ❤️"
};
