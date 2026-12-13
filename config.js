/*
  ───────────────────────────────────────────────────────────────
   EDIT THIS FILE to personalise the page. Nothing else needs to change.
  ───────────────────────────────────────────────────────────────
*/
window.SITE = {
  bride: "Akanksha",
  groom: "Akash",

  // Wedding date in India time (IST). The "married for" clock counts up
  // from this moment, and every 12 December shows "Happy Nth anniversary".
  weddingDate: "2026-12-12T20:00:00+05:30",

  // ── PHOTO OF THE COUPLE (top of the page) ───────────────
  // e.g. "media/couple.jpg". Until it's set, their initials are shown instead.
  couplePhoto: "",
  // A short video plays instead of the photo when set (muted loop, tap 🔇 for sound).
  coupleVideo: "media/couple.mp4",
  coupleVideoPoster: "media/couple-poster.jpg",
  couplePhotoCaption: "the happy couple",

  // Name of the friends' group, shown in the chat header.
  groupName: "Shaadi Squad",
  groupCreator: "Maurice",          // shown as "Maurice created this group…"

  // ── WISHES FROM THE GANG ────────────────────────────────
  // One entry per friend. They show up as group-chat messages.
  // Add every friend here.
  wishes: [
    { from: "Shubham", text: "Babul ki duayein leti ja, ja tujhko sukhi sansar mile" },
    { from: "Preyansh", text: "Kripya apne sasural walo pr taras khaye aur unka saara gussa apne patidev pr nikale🙏" },
    { from: "Manpreet", text: "Sasural jake content ki koi kami na rahe, tathastu" },
    { from: "Rishita", text: "Congratulations for starting a new chapter of your life, Akanksha. Hope its all that you’ve dreamt of and more. You owe me a treat once I’m back!" },
    { from: "Maurice", text: "Akanksha congratulations! I love our chai pr charcha 😂. Akash is very lucky. Make sure he knows it. Keep slayying! 🔥" },
    { from: "Yashika", text: "Finally, the moment has arrived! Heartiest congratulations, Akanksha! Wishing you a lifetime of love, laughter and endless couple goals. Now let the happily-ever-after roll! ❤️🥂" }
    // { from: "Friend's name", text: "Their message" },
  ],

  // ── VIDEO ───────────────────────────────────────────────
  // Leave as null until you have it. Then use ONE of these:
  //   video: { src: "media/video.mp4", poster: "media/video-poster.jpg" }
  //   video: { embed: "https://www.youtube.com/embed/VIDEO_ID" }        (YouTube)
  //   video: { embed: "https://drive.google.com/file/d/FILE_ID/preview" } (Google Drive)
  // Use "embed" for big files (GitHub won't take files over 100 MB).
  video: { src: "media/video.mp4", poster: "media/video-poster.jpg" },

  // ── PHOTOS ──────────────────────────────────────────────
  // Files live in media/photos/. Captions are handwritten on the polaroid.
  // Optional `from` adds a small "from Name" credit under the caption.
  photos: [
    { src: "media/photos/06.jpg", caption: "We learnt to dance badly and never underestimated it." },
    { src: "media/photos/07.jpg", caption: "Pretending to work since forever" },
    { src: "media/photos/08.jpg", caption: "Festive nights, front row" },
    { src: "media/photos/09.jpg", caption: "The gang, plus the fluffiest member" },
    { src: "media/photos/10.jpg", caption: "Window shopping, professionally" },
    { src: "media/photos/11.jpg", caption: "Soon to be a camera professional advising the wedding photographer" },
    { src: "media/photos/12.jpg", caption: "Quick sync. Zero agenda. 📸" },
    { src: "media/photos/13.jpg", caption: "Do not disturb: lunch in progress" },
    { src: "media/photos/14.jpg", caption: "Chai break that turned into a photoshoot" },
    { src: "media/photos/15.jpg", caption: "Stay wild (but be home by 10)" },
    { src: "media/photos/16.jpg", caption: "Parking lot photoshoot, as one does" },
    { src: "media/photos/17.jpg", caption: "The whole gang, festival mode on" },
    { src: "media/photos/18.jpg", caption: "Officially stuck with each other" }
  ],

  // ── MUSIC (optional) ────────────────────────────────────
  // e.g. "media/music.mp3" — adds a play/pause button. Never autoplays.
  music: ""
};
