// To add a game, copy one block and change it. Its icon, window and share page are created from here.
// Pictures live in public/media/<slug>/.
// imageRatio: width divided by height of the screenshots, so their place is ready before they load.
// slug: the address, /games/<slug>. oldId: keeps old /projects/<id> links working (not needed for new games).
export const contentData = [
  {
    slug: "mega-harvester",
    oldId: 2,
    title: "Mega Harvester",
    platform: "Mobile",
    date: "2023",
    studio: "MakeMake",
    publisher: "Homa",
    downloads: "10M+",
    summary: "Harvesting simulation with more than 10M downloads on Google Play",
    mine: "Led the production cycle, owned level design and worked on the core gameplay systems.",
    role: "Level Design and Product Management",
    genre: "Simulation",
    skills: [
      "Design",
      "Team Management",
      "Game Publishing",
      "Unity"
    ],
    color: "#d8361f",
    icon: "/media/mega-harvester/icon.webp",
    images: ["/media/mega-harvester/1.webp", "/media/mega-harvester/2.webp", "/media/mega-harvester/3.webp"],
    imageRatio: 0.461,
    video: "GL7e0V1g6TA",
    videoCover: "/media/mega-harvester/video.webp",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.makemake.megaharvester"
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/tr/app/mega-harvester-lumber-factory/id6458691785"
      }
    ],
    text: [
      "Mega Harvester is one of the largest projects I’ve worked on, developed in collaboration with HOMA. The idea began with exploring the first-person perspective of heavy-duty machinery in a more grounded and realistic way. We focused on log cutting as the core mechanic, then built on it with progression systems, upgrades, and city-building elements.",
      "The game’s core loop was inspired by Build Brigade (also published by HOMA), featuring a satisfying cycle of resource gathering, machine upgrading, order delivery, and city development. We introduced a seasonal structure, where each season brought new tree types, distinct city layouts, and a clear completion goal: finishing all buildings within that season’s map.",
      "The game was well received, reaching over 10 million installs on Google Play alone, and praised for its immersive perspective and satisfying progression.",
      "I contributed across many areas of development, primarily leading the production cycle, owning the level design, and collaborating on core gameplay systems."
    ]
  },
  {
    slug: "beads-out",
    title: "Beads Out",
    platform: "Mobile",
    studio: "Go Games",
    publisher: "Voodoo",
    downloads: "5M+",
    summary: "Conveyor puzzle with more than 5M downloads on Google Play",
    mine: "Level funnel and polish for the release.",
    role: "Product Manager",
    genre: "Puzzle",
    skills: [
      "Level Funnel",
      "Polish",
      "Game Publishing"
    ],
    color: "#1a7fd6",
    icon: "/media/beads-out/icon.webp",
    images: ["/media/beads-out/1.webp", "/media/beads-out/2.webp", "/media/beads-out/3.webp"],
    imageRatio: 0.561,
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.gogames.sandsout"
      }
    ],
    text: [
      "Beads Out is a color sorting puzzle: fill the boxes with beads and keep the conveyor clear. It was made at Go Games and published by Voodoo.",
      "I joined during the release phase and worked on the level funnel and polish."
    ]
  },
  {
    slug: "carpet-cleaning",
    oldId: 3,
    title: "Carpet Cleaning",
    platform: "Mobile",
    date: "2023",
    studio: "MakeMake",
    downloads: "1M+",
    summary: "ASMR cleaning simulation with more than 1M downloads on Google Play",
    mine: "Level design and product management: progression pacing, content variety and player satisfaction.",
    role: "Level Design and Product Management",
    genre: "Simulation",
    skills: [
      "Design",
      "Team Management",
      "Game Publishing",
      "Unity"
    ],
    color: "#0d8f86",
    icon: "/media/carpet-cleaning/icon.webp",
    images: ["/media/carpet-cleaning/1.webp", "/media/carpet-cleaning/2.webp", "/media/carpet-cleaning/3.webp"],
    imageRatio: 0.561,
    video: "Vcq6cl-B674",
    videoCover: "/media/carpet-cleaning/video.webp",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.makemake.carpetcleaning"
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/tr/app/carpet-cleaning-asmr/id6501984874"
      }
    ],
    text: [
      "Inspired by the popularity of ASMR content and the success of My Perfect Hotel, Carpet Cleaning blends satisfying texture-cleaning mechanics with simulation gameplay. We designed a two-step system where players first foam and then squeegee carpets clean, using intuitive touch gestures to erase layers of dirt and reveal vibrant patterns.",
      "After the initial prototype, we gradually expanded the game loop by introducing larger carpets, VIP customers, carpet disinfecting, and furniture cleaning. These additions added variety and depth to the experience, making the overall gameplay more immersive and engaging.",
      "I was responsible for level design and product management, focusing on progression pacing, content variety, and player satisfaction. This project was a fun challenge in crafting mechanics that delivered both visual payoff and tactile pleasure, resonating with the core ASMR audience."
    ]
  },
  {
    slug: "scrape-garden",
    oldId: 0,
    title: "Scrape Garden",
    platform: "Mobile",
    date: "2025",
    studio: "Teek Games",
    summary: "Double Sided puzzle with Gardening theme inspired stack puzzle game",
    mine: "Level designer and product manager: difficulty curve, user flow and overall pacing.",
    role: "Ideation, Level Design, Creative Direction and project management",
    genre: "Dock Sort Puzzle",
    skills: [
      "Design",
      "Team Management",
      "Game Publishing",
      "Unity"
    ],
    color: "#3f8f2b",
    icon: "/media/scrape-garden/icon.webp",
    images: ["/media/scrape-garden/1.webp", "/media/scrape-garden/2.webp", "/media/scrape-garden/3.webp"],
    imageRatio: 0.561,
    links: [],
    note: "No longer listed on the store",
    text: [
      "Scrape Garden is a puzzle game developed at Teek Games, combining dual-layered matching mechanics with a farmer’s market theme. Players cut crops on stacked grids to create satisfying combos and clear boards with strategic planning.",
      "I contributed as both the level designer and product manager, working closely with the team to shape the game’s difficulty curve, user flow, and overall pacing. I particularly enjoyed how we aligned the core mechanic with the game’s aesthetic, making every action feel both tactile and thematic.",
      "This project stands out to me for its playful tone and well-executed mechanic fusion — a great example of cross-functional collaboration within a small team."
    ]
  },
  {
    slug: "hexadial",
    oldId: 1,
    title: "HEXADIAL",
    platform: "Mobile",
    date: "2025",
    studio: "Teek Games",
    summary: "Stack hexagon game with a twist, moving platforms",
    mine: "Came up with and built the core mechanic, designed the levels and ran the project from concept to release.",
    role: "Ideation, Level Design, Creative Direction and project management",
    genre: "Puzzle",
    skills: [
      "Design",
      "Team Management",
      "Game Publishing",
      "Unity"
    ],
    color: "#3a62c9",
    icon: "/media/hexadial/icon.webp",
    images: ["/media/hexadial/1.webp", "/media/hexadial/2.webp", "/media/hexadial/3.webp"],
    imageRatio: 0.458,
    links: [],
    note: "No longer listed on the store",
    text: [
      "Hexa-Dial is a fast-paced puzzle game built around a unique mechanic: moving platforms that dynamically shift hexagonal tiles for sorting. I ideated and implemented the core mechanic, designed the levels, and managed the project from concept to release.",
      "What I enjoyed most about this project was introducing motion into a typically static genre. The added challenge of anticipation gave the game a fresh twist."
    ]
  },
  {
    slug: "delicious-eating-simulator",
    oldId: 4,
    title: "Delicious Eating Simulator",
    platform: "Mobile",
    date: "2022",
    studio: "MakeMake",
    downloads: "100K+",
    summary: "Mukbang Simulator with a live stream theme",
    mine: "Level design in Unity, plus running the production pipeline across art and programming.",
    role: "Level Design and Product Management",
    genre: "Simulation",
    skills: [
      "Design",
      "Team Management",
      "Game Publishing",
      "Unity"
    ],
    color: "#e2588b",
    icon: "/media/delicious-eating-simulator/icon.webp",
    images: ["/media/delicious-eating-simulator/1.webp", "/media/delicious-eating-simulator/2.webp", "/media/delicious-eating-simulator/3.webp"],
    imageRatio: 0.561,
    video: "k1_qqGzOt9Q",
    videoCover: "/media/delicious-eating-simulator/video.webp",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.makemake.deliciouseatingsimulator"
      }
    ],
    text: [
      "In this game, players prepare meals for a streamer character, whose audience reacts in real-time once the stream begins. After each dish is served, viewers comment on which food they want next — and choosing the right one boosts your viewer count. The goal is to hit a target number of viewers by the end of each plate. I was responsible for level design in Unity, and I also oversaw the production pipeline, coordinating both asset creation and programming throughout development. This project was especially fun to work on due to its playful theme and reactive gameplay loop. It also tested well during its CPI phase in 2022, showing promising results for marketability."
    ]
  },
  {
    slug: "plantoid",
    oldId: 5,
    title: "Plantoid",
    platform: "Mobile",
    date: "2022",
    studio: "MakeMake",
    downloads: "10K+",
    summary: "Space Farming Simulator with cute Beasts",
    mine: "In-game economy design and project planning, with the currency flow mapped in Machinations.",
    role: "Ideation, Documentation, Economy Design, Product Management",
    genre: "Simulation",
    skills: [
      "Design",
      "Team Management",
      "Game Publishing",
      "Unity"
    ],
    color: "#1c9aa8",
    icon: "/media/plantoid/icon.webp",
    images: ["/media/plantoid/1.webp", "/media/plantoid/2.webp", "/media/plantoid/3.webp"],
    imageRatio: 1.777,
    video: "f1OffPkhnyA",
    videoCover: "/media/plantoid/video.webp",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.makemake.plantoid"
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/tr/app/plantoid/id1620214221"
      },
      {
        label: "Economy map",
        url: "https://my.machinations.io/d/publicver-plantoid---mvp/49c83b8225fe11f0abac028ecffc1261"
      }
    ],
    text: [
      "Plantoid is one of the most ambitious projects I’ve worked on — a casual farming and creature-breeding game originally designed with the potential to evolve into a blockchain-integrated experience as part of a collaboration between Voodoo and Tencent. In the initial phases, the game was developed and released as a mobile farming simulator, where players cultivated crops and bred alien-like creatures within a dynamic resource system. The long-term vision included turning these creatures into NFT collectibles within a player-owned ecosystem. I was responsible for in-game economy design and project planning, particularly during a two-month design phase where we explored mechanics, progression, and monetization strategies. I used Machinations to map and document the game’s currency flow, helping ensure a balanced and engaging economic loop which was a great learning experience!"
    ]
  },
  {
    slug: "nkimmm",
    oldId: 6,
    title: "NKIMMM",
    platform: "PC",
    date: "2020",
    summary: "Interactive personal story about loss and grief",
    mine: "Everything: idea, 2D and 3D art, sound and interactive programming in Unity with a Kinect sensor.",
    role: "Ideation, Documentation, 3D and 2D Art, Sound Design, Interactive Programming in Unity with Kinect Sensor, Project Owner",
    genre: "Interactive Story",
    skills: [
      "Design",
      "C#",
      "Unity",
      "Art",
      "Sound"
    ],
    color: "#2b2b3d",
    icon: "/media/nkimmm/icon.webp",
    images: ["/media/nkimmm/1.webp", "/media/nkimmm/2.webp", "/media/nkimmm/3.webp"],
    imageRatio: 1.777,
    video: "5q60fkn8BqI",
    videoCover: "/media/nkimmm/video.webp",
    links: [
      {
        label: "itch.io",
        url: "https://yegenaga.itch.io/nkimmm"
      }
    ],
    text: [
      "NKIMMM is an interactive narrative experience developed as part of my 2020 Graduation Project at Bilgi University’s Digital Game Design program. Told through a written letter from the protagonist to their late mother, the game explores the complex emotions surrounding loss, grief, and remembrance. The player is invited into this intimate journey, experiencing the protagonist’s thoughts and memories through their own words. This was a deeply personal project. I created NKIMMM as a way to process my own experience with loss — not just to understand it better, but to give myself time and space with the subject. The graduation project offered the perfect opportunity to approach something so personal through the medium of games. And it truly was."
    ]
  },
  {
    slug: "will",
    oldId: 7,
    title: "Will",
    platform: "PC",
    date: "2018",
    summary: "An existential short story made for a game jam about borders",
    mine: "Narrative and concept design, documentation and sound design.",
    role: "Ideation, Documentation, Sound Design",
    genre: "Adventure",
    skills: [
      "Design",
      "C#",
      "Unreal Engine",
      "Art",
      "Sound"
    ],
    color: "#a3541a",
    icon: "/media/will/icon.webp",
    images: ["/media/will/1.webp", "/media/will/2.webp", "/media/will/3.webp"],
    imageRatio: 1.777,
    links: [
      {
        label: "itch.io",
        url: "https://yegenaga.itch.io/will"
      }
    ],
    text: [
      "Will is a first-person role-playing game created for GameJam.03, developed under the theme of “Borders.” The game explores the invisible limitations we place on ourselves — shaped by desire, culture, society, and norms — and how willpower plays a role in challenging or submitting to those boundaries. The player joins the protagonist, Will, on a reflective journey through memory and constraint, questioning the borders of choice, identity, and self-perception. The gameplay was inspired by Walter Benjamin’s Angel of History — portraying time not as progress, but as an accumulation of recurring moments. Players repeat the same sequence of choices in a loop, gradually testing their own will and agency within a world that resists change. I contributed to the game’s narrative and conceptual design, shaping its philosophical foundation and emotional progression. The game was well received at the game jam, praised for its thematic depth and experimental approach to narrative design."
    ]
  },
  {
    slug: "whack-a-mole",
    oldId: 8,
    title: "Whack-a-Mole",
    platform: "Physical",
    date: "2018",
    summary: "A two-player arcade toy programmed with Arduino",
    mine: "Programming. My classmate built the electronics.",
    role: "Programming, Building",
    genre: "Physical Game / Arcade",
    skills: [
      "C++",
      "Arduino"
    ],
    color: "#c2410c",
    icon: "/media/whack-a-mole/icon.webp",
    images: [],
    video: "lufwSotspUE",
    videoCover: "/media/whack-a-mole/video.webp",
    links: [],
    text: [
      "As part of the VCD 491 Physical Interaction Design II course in Spring ’18, my classmate and I developed a physically interactive toy using C++ and Arduino. We chose to recreate a Whack-a-Mole game, where I handled the programming, and my classmate was responsible for the electronics. The game featured a two-player system where each player sat across from each other on a board, aiming to press the lighted button as quickly as possible. The player who presses more buttons wins, and the game restarts after each round. It was a fun and rewarding project, combining coding with hands-on physical design."
    ]
  }
];
