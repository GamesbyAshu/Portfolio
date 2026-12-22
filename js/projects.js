/* ============================================================
   ALL PORTFOLIO CONTENT LIVES HERE.
   To add a project: copy one { ... } block, change the values.

   video : Google Drive file ID (the part after /file/d/ in the link).
           The file must be shared as "Anyone with the link".
   thumb : image path. Leave it out to show a plain colour tile.
   live  : link that opens in a new tab (game / website / store).
   trailer : local video path, relative to index.html.
   ============================================================ */

const PROFILE = {
  name: "Ashutosh Yadav",
  email: "ashutoshyaa@gmail.com",
  phone: "+91 63867 78316",
  phoneLink: "+916386778316",
  linkedin: "https://www.linkedin.com/in/ashutosh-yadav-82314a322",
  github: "https://github.com/ashuz1",
  playStore: "https://play.google.com/store/apps/developer?id=White+House+Gaming",
  gamePortfolio: "https://ashuz1.github.io/Ashutosh_Yadav/",
  allVideos: "https://drive.google.com/drive/folders/1zV7AU0pcsAJe27zSZDHWMx97QxEcT7YM",
  location: "Varanasi, UP, India",
  // To update your CV, replace this file with the new PDF (keep the same name).
  resume: "assets/Ashutosh_Yadav_Resume.pdf"
};

/* ---------- Work experience (newest first) ---------- */
const EXPERIENCE = [
  {
    company: "Freelance", role: "Unity Developer", period: "Aug 2026 - Present",
    points: [
      "Working independently with clients on Unity projects: games, VR/AR and simulations."
    ]
  },
  {
    company: "UnderPin Technology", role: "Unity Developer", period: "Dec 2024 - Jul 2026",
    points: [
      "Developed gameplay systems and optimised performance for real-money games.",
      "Built and maintained 20+ mobile games: slot, arcade and casual.",
      "Built multiplayer Indian casino-style games (Andar Bahar, Matka, Roulette, Mines, Chicken Road, Ludo) with real-time play over Socket.IO.",
      "Built matchmaking, room management, player synchronisation and betting systems."
    ]
  },
  {
    company: "Amunis Technology", role: "Unity Developer", period: "2024",
    points: [
      "Developed gameplay systems and optimised performance for real-money games on Android and iOS.",
      "Used asset bundles to deliver game content."
    ]
  },
  {
    company: "XR Digitech", role: "AR/VR Developer", period: "2023",
    points: [
      "Built interactive VR experiences and integrated the Oculus SDK.",
      "Designed spatial UI systems for VR."
    ]
  }
];

const EDUCATION = [
  {
    title: "B.Tech, Information Technology",
    place: "Bundelkhand Institute of Engineering and Technology", period: "2019 - 2023"
  }
];

/* ---------- Other key work (no public video) ---------- */
const HIGHLIGHTS = [
  {
    title: "VRTS Simulation Tool", tag: "Indian Air Force · Contract project",
    desc: "Unity-based tools for creating VR training simulations without coding. Deployed to VR, PC, Android and custom joystick-controlled rigs."
  },
  {
    title: "Chat-Controlled Game", tag: "YouTube Live",
    desc: "A game the audience controls through YouTube Live chat. Chat commands trigger gameplay events in real time during the stream."
  }
];

const ROLE = "Collaborator · Unity Developer";
const T = id => "assets/thumbs/" + id + ".jpg";

/* ---------- Featured work (shown first) ----------
   built / challenge / result are optional. Leave one out and it is not shown. */
const FEATURED = [
  {
    title: "OMG - One More Game",
    role: "Solo developer · White House Gaming",
    desc: "A multi-game platform on Google Play with casual and hyper-casual games in one app.",
    built: "Every game in the app and the full backend: authentication, player data, leaderboards, tournaments, daily rewards and cloud sync, with Firebase, analytics and AdMob.",
    challenge: "One architecture that holds many games in a single app, sharing accounts, rewards and tournaments.",
    result: "Live on Google Play with a 5.0 rating. I run publishing and live operations myself.",
    tags: ["Unity", "C#", "Firebase", "Backend", "Android"],
    live: "https://play.google.com/store/apps/details?id=com.WhiteHouseGaming.OneMoreGame", liveLabel: "Google Play",
    thumb: "assets/omg/shot3.jpg", thumbPos: "top"
  },
  {
    title: "Multiplayer Real-Money Games",
    role: "Unity Developer · UnderPin Technology",
    desc: "Real-time multiplayer card and table games for mobile. The video shows Andar Bahar.",
    built: "Andar Bahar, Matka, Roulette, Mines, Chicken Road and Ludo, with matchmaking, room management, player synchronisation and betting systems.",
    challenge: "Keeping every player at a table in sync in real time over Socket.IO, while keeping network use low on mobile.",
    result: "Six multiplayer titles, alongside 20+ slot and casual games built and maintained in the same role.",
    tags: ["Unity", "C#", "Socket.IO", "Multiplayer", "Mobile"],
    video: "15KoZiO6HVzPXc-MALRiYd8lB16SO0Zq1", thumb: "assets/thumbs/15KoZiO6HVzPXc-MALRiYd8lB16SO0Zq1.jpg"
  },
  {
    title: "Dodge Master",
    role: "Mixed reality game · Meta Quest",
    desc: "A mixed reality game that plays inside your real room.",
    built: "The game and its mixed reality layer, using Meta Quest spatial awareness and room mapping.",
    challenge: "Making the gameplay fit any real room, so walls and furniture become part of the game.",
    result: "Optimised for room-scale play on Meta Quest devices.",
    tags: ["Unity", "C#", "Mixed Reality", "Meta Quest"],
    video: "1JrpjrL-ktGstFKnOSR7CjHYc8gSnkAua", thumb: "assets/thumbs/1JrpjrL-ktGstFKnOSR7CjHYc8gSnkAua.jpg"
  },
  {
    title: "Spine Surgery Simulation",
    role: "Collaborator · Unity Developer",
    desc: "A VR surgical trainer. The trainee picks real instruments from a tray and follows task prompts to open the cut and remove bone on a 3D patient.",
    tags: ["Unity", "C#", "VR", "Medical"],
    video: "1JmM4C4pd30scGSNZuruGorO-mi8nUnRR", thumb: "assets/thumbs/1JmM4C4pd30scGSNZuruGorO-mi8nUnRR.jpg"
  }
];

/* ---------- 01. Simulations, VR and AR ---------- */
const SIMULATIONS = [
  {
    title: "Watcher on the Wall",
    role: "White House Gaming · Meta Quest",
    desc: "A VR game for Meta Quest with levels, unlockable settings and an endless mode.",
    tags: ["Unity", "VR", "Meta Quest"],
    trailer: "assets/trailers/Watcher on the Wall - Store Trailer.mp4",
    thumb: "assets/trailers/watcher-poster.jpg",
    live: "https://www.meta.com/experiences/watcher-on-the-wall/1561114843750425/",
    liveLabel: "Open in Meta Quest Store",
    featured: true
  },
  {
    title: "Spine Surgery Simulation",
    desc: "A VR surgical trainer. The trainee picks real instruments from a tray (retractor, drill, forceps) and follows task prompts to open the cut and remove bone on a 3D patient, with a reference monitor beside the table.",
    tags: ["Unity", "C#", "VR", "Medical"],
    video: "1JmM4C4pd30scGSNZuruGorO-mi8nUnRR", featured: true
  },
  {
    title: "Metaverse Medical Simulation",
    desc: "A shared virtual space for medical training, where learners explore and practise inside a 3D environment.",
    tags: ["Unity", "C#", "Metaverse", "Medical"],
    video: "1JpkYuNmbDQd6dNeFE7EdE01Hr6H8e85h", featured: true
  },
  {
    title: "Strile VR",
    desc: "A first-person VR walkthrough of an industrial facility with hand presence and object interaction.",
    tags: ["Unity", "C#", "VR", "Industrial"],
    video: "1YhMjl_RxGmnRzVeq12c1WpqudPdFAnpB",
    more: [{ label: "Second recording", video: "1FCohaBOsCfc5TYCa6W_PCwKnKtyRVnCd" }]
  },
  {
    title: "Human Anatomy",
    desc: "An anatomy explorer with a system menu. Pick skeletal, muscular, nervous or another body system and inspect it on a full 3D human model.",
    tags: ["Unity", "C#", "Education"],
    video: "1qUoOoON1W0vjwXhOYEVjadChcmCqQxLv"
  },
  {
    title: "Titration Lab",
    desc: "A virtual chemistry lab that walks the student through a titration experiment with on-screen guidance.",
    tags: ["Unity", "C#", "Education", "Lab"],
    video: "1j3tE_7HWq1gPbR5FQbFi8M9IXry-tNMg"
  },
  {
    title: "Cold Storage",
    desc: "VR training for cold storage staff. Unload crates from the truck, stack them on the racks, operate the shutter and start the nitrogen generator in the plant room, all with tracked hands.",
    tags: ["Unity", "C#", "VR", "Industrial"],
    video: "1JdkgTzRlY731MK4HnKKf5nf2569lB3rt"
  },
  {
    title: "Blister Packing Machine",
    desc: "A guided equipment trainer. On-screen instructions and highlighted parts walk the operator through powering, setting up and running the machine one step at a time.",
    tags: ["Unity", "C#", "Industrial"],
    video: "1EUuTfCM2CJcQ8kPQiU-TKk3gG06CDDBX"
  },
  {
    title: "Solar System AR",
    desc: "An augmented reality solar system that places the planets in the room around you.",
    tags: ["Unity", "C#", "AR", "Education"],
    video: "1JtqcRmTAj4sONpls6UY2ZHhJUe1omput", thumb: false
  },
  {
    title: "Web AR with Needle",
    desc: "An AR scene that runs in the browser with no app install, built with Needle Engine.",
    tags: ["Needle Engine", "WebXR", "AR"],
    live: "https://ashuz1.github.io/Web-AR-using-Needle/", liveLabel: "Open in browser", thumb: false
  },
  {
    title: "Rifle Simulation (Proof of Concept)",
    desc: "An early prototype of a weapon handling simulation, recorded inside the Unity editor.",
    tags: ["Unity", "C#", "Prototype"],
    video: "1Wrq2E9br-_knA7pFUPyuUUXs8119kk8G"
  },
  {
    title: "Dodge Master",
    desc: "A mixed reality game for Meta Quest. It uses spatial awareness and room mapping, so the game plays inside your real room.",
    tags: ["Unity", "C#", "Mixed Reality", "Meta Quest"],
    video: "1JrpjrL-ktGstFKnOSR7CjHYc8gSnkAua"
  },
  {
    title: "Ikshana",
    desc: "A VR anatomy lab. Switch between skeleton, muscles and organ systems, then grab or touch any part to pull it out and see its name, from hand bones to the right lung.",
    tags: ["Unity", "C#", "VR", "Medical", "Education"],
    video: "1Jv7hHdrBCDETI3nzf6LMUNVg4xux-doL"
  }
].map(p => ({ role: ROLE, thumb: p.video ? T(p.video) : "", ...p }));

/* ---------- 02. Games ---------- */
const OMG = {
  title: "OMG - One More Game",
  studio: "White House Gaming",
  desc: "Our own game. A multi-game platform with casual and hyper-casual games in one app. I built the games and the full backend: authentication, player data, leaderboards, tournaments, rewards and cloud sync, plus Firebase, analytics and AdMob. I run it end to end, from development to publishing and live operations.",
  facts: ["Android", "5.0 rating", "100+ downloads", "Firebase", "Tournaments", "AdMob"],
  link: "https://play.google.com/store/apps/details?id=com.WhiteHouseGaming.OneMoreGame",
  icon: "assets/omg/icon.png",
  shots: ["assets/omg/shot1.jpg", "assets/omg/shot2.jpg", "assets/omg/shot3.jpg", "assets/omg/shot4.jpg"],
  site: "https://whitehousegaming.com/games",
  // Mini games inside OMG. Each card links to its page on whitehousegaming.com.
  games: [
    ["Cup Matching", "Puzzle", "cup-matching", "A shuffling-cups puzzle challenge across 100+ levels."],
    ["Balloon Splash", "Casual Arcade", "balloon-splash", "Pop, splash, repeat. Endless casual fun for all ages."],
    ["Water Mobile", "Arcade", "water-mobile", "Beat the world record on the childhood classic."],
    ["Merge IT", "Merge Puzzle", "drop-merge-it", "Merge matching numbers, chase the highest tile."],
    ["Nut Bolt", "Puzzle", "nut-bolt", "Unscrew the right pins in the right order to clear the board."],
    ["Wood Block Puzzle", "Block Puzzle", "wood-block-puzzle", "Fit the blocks, clear the lines, keep the grid open."],
    ["Wordly", "Word Game", "wordly", "Guess the hidden 4-letter word before you run out of tries."]
  ].map(([title, genre, slug, desc]) => ({
    title, genre, desc,
    link: "https://whitehousegaming.com/games/" + slug,
    cover: "assets/omg/games/" + (slug === "drop-merge-it" ? "merge-it" : slug) + ".webp"
  }))
};

const VOLLEYBALL = {
  title: "Volleyball Family",
  studio: "White House Gaming",
  role: "White House Gaming · Multiplayer",
  desc: "An online multiplayer volleyball game for Android with 3D arcade matches.",
  facts: ["Android", "Multiplayer", "Google Play"],
  tags: ["Unity", "Multiplayer", "Android"],
  live: "https://play.google.com/store/apps/details?id=com.volleyballpro.beachcourt",
  liveLabel: "Get it on Google Play",
  trailer: "assets/trailers/Volleyball Family - NPC Cinematic Action Cut.mp4",
  thumb: "assets/trailers/volleyball-poster.jpg"
};

const GAMES = [
  {
    title: "Horde Shooter",
    desc: "Survive waves of enemies. Plays in the browser, no install.",
    tags: ["Unity", "WebGL", "Playable"],
    live: "https://gamesbyashu.github.io/HeardShooter/", liveLabel: "Play in browser", thumb: false
  },
  {
    title: "Game Jam Entry",
    desc: "A small 3D mobile game made under game jam time limits.",
    tags: ["Unity", "Game Jam"],
    video: "12iT5twYTdrzsodepu6lAg6iFkkn4sFUY", thumb: T("12iT5twYTdrzsodepu6lAg6iFkkn4sFUY")
  },
  {
    title: "3D Farm World Prototype",
    desc: "A low-poly 3D world prototype with character movement and exploration.",
    tags: ["Unity", "3D", "Prototype"],
    video: "1zWAKOqpdGcp7OfKm9q7LgYXq2WQ8mJDo", thumb: T("1zWAKOqpdGcp7OfKm9q7LgYXq2WQ8mJDo")
  },
  {
    title: "Maze Runner",
    desc: "One of my first mobile games: find the way through a maze using touch controls.",
    tags: ["Unity", "Mobile", "2022"],
    video: "12E9N1G8P6aWZYm1abx0bci9wofVPKjv0", thumb: T("12E9N1G8P6aWZYm1abx0bci9wofVPKjv0")
  }
];

/* ---------- Casual games (short clips cut from the showreel) ----------
   clip : a video file in assets/clips. thumb is the matching .jpg. */
const SHOWREEL = "1_lB1sp6LCnoFo5Hy5bCnPh7SdQcWnosA";
const CASUAL = [
  ["Space Shooter", "space-shooter", "Fly a ship through space, dodge and shoot down enemies.", ["Unity", "2D", "Arcade"]],
  ["Cube Merge", "cube-merge", "Drop numbered cubes into the tray and merge matching ones for a higher score.", ["Unity", "3D", "Puzzle"]],
  ["Stack It", "stack-it", "Drop furniture from above and keep the tower from falling.", ["Unity", "Physics", "Casual"]],
  ["Fruit Slice", "fruit-slice", "Swipe to slice whatever flies across the screen.", ["Unity", "Mobile", "Arcade"]],
  ["Peg Drop", "peg-drop", "Balls bounce down through the pegs. Move the basket to catch them.", ["Unity", "Physics", "Casual"]],
  ["Number Ball", "number-ball", "Launch the ball to fill the number shape and clear the level.", ["Unity", "Mobile", "Puzzle"]],
  ["Astronaut Jump", "astronaut", "A one-tap game with a jetpack astronaut.", ["Unity", "2D", "Casual"]],
  ["Board Game", "board-game", "A turn-based board game played on a grid of connected tiles.", ["Unity", "2D", "Board"]],
  ["Platformer & Racing Prototypes", "platformer-racing", "Three early prototypes side by side: two platformers and a road racer.", ["Unity", "Prototype"]],
  ["3D Town Prototypes", "town-prototypes", "Early prototypes: a 3D town game and a 2D platformer.", ["Unity", "3D", "Prototype"]]
].map(([title, file, desc, tags]) => ({
  title, desc, tags, clip: "assets/clips/" + file + ".mp4", thumb: "assets/clips/" + file + ".jpg"
}));

/* ---------- 04. Multiplayer real-money games ---------- */
// These recordings start on a screen-recorder window, so they show a plain tile instead.
const NO_THUMB = ["Roulette", "Aviator", "Dragon Tiger & Horse Racing"];
const CASINO = [
  ["Blackjack", "1F06PwdkAPHv6OZ5Td9Q-bBNcdY0eTqux"],
  ["Baccarat", "1P6VBMbEzmA4HG7uy5ZgVbrVnLDb6zrrX"],
  ["Roulette", "1OseA-v93_Y6-tEiHgcNb86JTISi1U6yn"],
  ["Andar Bahar", "15KoZiO6HVzPXc-MALRiYd8lB16SO0Zq1"],
  ["Aviator", "17L-1aymiX1YsCYw3BpIFTjEx6cB8kLMm"],
  ["Plinko", "1_-TZEtue6I2cIPSyLPlUfiVKkzEYaipt"],
  ["Mines", "1dKevQtwA5RPtj9hmCS9dZbjWy6oYy3aq"],
  ["Hexa Keno", "1rZIZnnobMkjkOR_IUEHH67o7bWBIj811"],
  ["32 Cards", "1KxMPxlVkr0Jfrj_Lpw4qCaUEsFe3eVrA"],
  ["Card Matka", "1mTnnDUF1DhmNLxnUz-Mf0DEHILxBteyP"],
  ["Dragon Tiger & Horse Racing", "1NTXH8eVFLuOb2PNZWtQV4y-YgzWc5JhQ"],
  ["Chicken Road", "11uVWqJD87OFtdzfVTQxay-RLr4KCH4ii"],
  ["Slot: Golden Slots", "1u37mhRUgMhXUyKc_ZLMC7w2QrPwi5sd-"],
  ["Slot: Time Machine", "1KZFR9vqQb-YAUVr1cyIkkchvRMTOnzxW"],
  ["Slot: Christmas Lights", "1O4bDucBvKZjzr1UG7jS3231O3efDLeOg"],
  ["Slot: Blood Eternal", "1PWCjPL4Nk1zpAby7Gt-rRdOz89otu8Uv"],
  ["Slot: Ultimate Fire Link", "1-Si4H7UKb39RVRrhgZcTojw37jY92qDa"],
  ["Slot: Planet Moolah", "17s3iy-bJVSYnUHBf3tiQwqawMpvemKcv"],
  ["Slot: Peaky Blinders", "1m_cb2uGKvEL7l7O9ySudhUlB49xKjKc2"],
  ["Slot: Bau Zai Zaokai", "1xFzZYd3Ddwe4cK2Po9zvcxhEhWm6lcGG"]
].map(([title, video]) => ({
  title, video, thumb: NO_THUMB.includes(title) ? "" : T(video), role: ROLE,
  desc: "Multiplayer real-money game. Game logic, UI and animation built in Unity.",
  tags: ["Unity", "C#", "Multiplayer", "Real-money"]
}));

/* ---------- 05. Web projects (built with AI coding tools) ---------- */
const SIDE = [
  {
    title: "PYQ Bundle",
    desc: "A syllabus and previous-year-question tracker for competitive exams, organised by exam, subject and topic.",
    live: "https://pyqbundle.com", thumb: "assets/shots/pyqbundle.jpg"
  },
  {
    title: "ReelForge",
    desc: "A video editor that runs in the browser: timeline, text, audio, effects, templates and export.",
    live: "https://gamesbyashu.github.io/Free-Video-editor/", thumb: "assets/shots/reelforge.jpg"
  },
  {
    title: "Task Manager",
    desc: "Project boards for organising tasks. Every board in one place.",
    live: "https://gamesbyashu.github.io/Task-Manager/", thumb: "assets/shots/taskmanager.jpg"
  },
  {
    title: "Reel Overlay Studio",
    desc: "Drop in a video, snapshot frames as polaroid overlays and export the result.",
    live: "https://gamesbyashu.github.io/Screeshot-video-editor/", thumb: "assets/shots/reeloverlay.jpg"
  },
  {
    title: "MatchNight",
    desc: "Party games for a football watch night: roulette, truth or dare and quiz for 2-10 players.",
    live: "https://gamesbyashu.github.io/Match-Night/", thumb: "assets/shots/matchnight.jpg"
  },
  {
    title: "Ballia Solar",
    desc: "A business website for a local solar energy provider.",
    live: "https://ashuz1.github.io/ballia-solar/", thumb: "assets/shots/balliasolar.jpg"
  }
];

/* ---------- Skills ---------- */
const SKILLS = [
  { group: "Engine & Programming", items: ["Unity 3D (Advanced)", "C#", "C", "Python"] },
  { group: "XR", items: ["XR Interaction Toolkit", "Oculus Integration", "OpenXR", "Meta Quest"] },
  { group: "Multiplayer & Backend", items: ["Photon Engine", "Socket.IO", "Firebase", "MongoDB", "REST APIs"] },
  { group: "Tools & Platforms", items: ["Blender", "ProBuilder", "Git", "Android", "Windows", "WebGL"] }
];
