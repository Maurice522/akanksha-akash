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
  couplePhotoCaption: "the happy couple",

  // Name of the friends' group, shown in the chat header.
  groupName: "Shaadi Squad",

  // ── WISHES FROM THE GANG ────────────────────────────────
  // One entry per friend. They show up as group-chat messages.
  // TODO: replace the placeholder text and add every friend.
  wishes: [
    { from: "Maurice", text: "[Your wish for Akanksha & Akash goes here]" }
    // { from: "Friend's name", text: "Their message" },
  ],

  // ── VIDEO ───────────────────────────────────────────────
  // Leave as null until you have it. Then use ONE of these:
  //   video: { src: "media/video.mp4", poster: "media/video-poster.jpg" }
  //   video: { embed: "https://www.youtube.com/embed/VIDEO_ID" }        (YouTube)
  //   video: { embed: "https://drive.google.com/file/d/FILE_ID/preview" } (Google Drive)
  // Use "embed" for big files (GitHub won't take files over 100 MB).
  video: null,

  // ── PHOTOS ──────────────────────────────────────────────
  // Files live in media/photos/. Captions are handwritten on the polaroid.
  // Optional `from` adds a small "from Name" credit under the caption.
  photos: [
    { src: "media/photos/06.jpg", caption: "We learnt to dance badly and never underestimated it.", from: "Faizan" },
    { src: "media/photos/01.jpg", caption: "Guest of honour" },
    { src: "media/photos/02.jpg", caption: "Nap squad" },
    { src: "media/photos/03.jpg", caption: "Partners in crime" },
    { src: "media/photos/04.jpg", caption: "Ready for the baraat" },
    { src: "media/photos/05.jpg", caption: "No comments" }
  ],

  // ── MUSIC (optional) ────────────────────────────────────
  // e.g. "media/music.mp3" — adds a play/pause button. Never autoplays.
  music: ""
};
