export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  process: string;
  software: string[];
  year: string;
  role: string;
  credits: { role: string; name: string }[];
  youtubeUrl?: string;
  thumbnail?: string;
  videos?: { url: string; label: string; thumbnail?: string }[];
  tagline?: string;
  gallery?: string[];
}

export const projects: Project[] = [
  {
    slug: "nepathya",
    title: "Nepathya",
    category: "Behind-the-Scenes Documentary",
    tagline: "An intimate journey into the unseen world behind Gujarati theatre.",
    description:
      "An intimate look behind the curtain of Gujarati theatre, where every performance is built on countless unseen moments. Nepathya explores the dedication, emotion, and relentless teamwork that transform a stage into a living story.",
    overview:
      "The applause belongs to the actors, but the story belongs to everyone behind the curtain.\n\n" +
      "Nepathya is a 36-minute documentary that takes viewers into the hidden world of Gujarati theatre, uncovering the dedication, pressure, creativity, and emotions that shape every live performance. Blending cinematic visuals with honest interviews, the film celebrates the artists, technicians, and backstage crew whose work remains invisible, yet essential.",
    process:
      "The vision behind Nepathya was to make the audience feel like a member of the backstage crew rather than just an observer. We followed the entire production process using professional cinema cameras, dedicated lighting setups, and high-quality audio recording to preserve the authenticity of every moment.\n\n" +
      "The documentary combines cinematic visuals with interview-driven storytelling, capturing not only the technical workflow but also the emotions, challenges, and teamwork that exist beyond the stage. Every frame was designed to showcase the passion and discipline that bring a theatrical performance to life.",
    software: ["Premiere Pro", "After Effects", "Photoshop"],
    year: "2026",
    role: "Director / Cinematographer / Editor",
    youtubeUrl: "https://youtu.be/wjGQf0JF300",
    thumbnail: "/6E9A6980.00_00_05_22.Still001.png",
    gallery: ["/nep 1.jpg", "/nep2.jpg", "/nep3.jpg"],
    credits: [
      { role: "Director", name: "Prem Dangar" },
      { role: "Cinematographer", name: "Prem Dangar And Friends" },
      { role: "Editor", name: "Prem Dangar" },
      { role: "Duration", name: "36 Minutes" },
      { role: "Genre", name: "Documentary" },
      { role: "Style", name: "Cinematic, Interview-Based, Netflix Inspired" },
      { role: "Location", name: "Gujarati Theatre Production" },
      { role: "Key Themes", name: "Backstage Culture, Teamwork, Real-Life Struggles, Theatre Production, Human Emotion, Artistic Dedication" },
    ],
  },
  {
    slug: "the-dream",
    title: "The Dream",
    category: "Short Film",
    description:
      "A surreal exploration of the subconscious through volumetric light and deep color grading.",
    overview:
      "The Dream is a cinematic short film that explores the landscape of the subconscious mind. Through carefully crafted visual effects, volumetric lighting, and a deeply considered color palette, the film invites viewers into a world between waking and sleep — where memory, emotion, and imagination converge into a single visual language.",
    process:
      "The creative process began with extensive storyboarding and mood boarding, drawing inspiration from the works of Tarkovsky and Terrence Malick. Every frame was designed to feel like a painting — compositionally balanced yet emotionally charged. The VFX pipeline involved multi-pass rendering in Blender, compositing in After Effects, and final grading in DaVinci Resolve to achieve the dreamlike quality that defines the piece.",
    software: ["After Effects", "Blender", "Premiere Pro", "DaVinci Resolve"],
    year: "2025",
    role: "Director / VFX Artist / Editor",
    youtubeUrl: "https://youtu.be/WrhAPd_G0TE",
    thumbnail: "/IMG_8259.00_02_17_03.Still001.png",
    gallery: ["/theedit1.jpg", "/theedit2.jpg", "/theedit3.jpg"],
    credits: [
      { role: "Direction & VFX", name: "Prem Dangar" },
      { role: "Editing", name: "Prem Dangar" },
      { role: "Color Grading", name: "Prem Dangar" },
      { role: "Sound Design", name: "Collaborative" },
    ],
  },
  {
    slug: "the-edited-dream",
    title: "TheEditedDream",
    category: "Short Film",
    description:
      "A short film crafted through cinematic editing — where every cut, transition, and rhythm tells the story.",
    overview:
      "TheEditedDream is a short film that explores the power of editing as a storytelling tool. It is a meditation on how images placed in sequence can evoke emotion, build tension, and create meaning beyond what any single frame could convey. Each transition is intentional, each cut a breath in the visual language of cinema.",
    process:
      "The film was constructed through an edit-first approach — beginning with the assembly of raw footage and sound, and allowing the story to emerge from the material itself. Rhythm was treated as a character: the pacing of cuts dictated the emotional arc, while color grading and sound design worked in harmony to create a unified cinematic experience.",
    software: ["Premiere Pro", "After Effects", "Photoshop"],
    year: "2025",
    role: "Director / Editor",
    youtubeUrl: "https://youtu.be/M0bvgRqMDfs",
    thumbnail: "/IMG_3263.00_04_56_21.Still001.png",
    gallery: ["/dream1.jpg", "/dream2.jpg", "/dream3.jpg"],
    credits: [
      { role: "Direction", name: "Prem Dangar" },
      { role: "Editing", name: "Prem Dangar" },
      { role: "Color Grading", name: "Prem Dangar" },
    ],
  },
  {
    slug: "edits",
    title: "Edits",
    category: "Fast-Cut Editing",
    description:
      "High-energy fast-cut edits — where rhythm, timing, and motion become the language.",
    overview:
      "A collection of fast-cut video edits that push the boundaries of rhythm and visual storytelling. Every frame is placed with intention — the cut is the beat, the transition is the breath. These edits explore the language of speed, music synchronization, and visceral visual impact.",
    process:
      "Each edit begins with a deep listen — understanding the music before a single clip is placed. The workflow is built around instinct and precision: building tension through tight cuts, releasing it through wide moments, and letting the sound dictate the pace of every sequence.",
    software: ["Premiere Pro", "After Effects"],
    year: "2025",
    role: "Video Editor",
    thumbnail: "/Dhurandhar The Revenge Official Hindi Trailer _ Ranveer S _ Aditya D _ Roaring In Cinemas Now.00_00_04_10.Still001.png",
    videos: [
      { url: "https://youtu.be/Xi7ofOVPSmI", label: "Edit 01", thumbnail: "/Dhurandhar The Revenge Official Hindi Trailer _ Ranveer S _ Aditya D _ Roaring In Cinemas Now.00_00_04_10.Still001.png" },
      { url: "https://youtu.be/IF0-im-Tt9c", label: "Edit 02", thumbnail: "/Home-01-Desktop-footer-images_0000s_0000_SM_BITS-OASIS-EDITED-39-copy_5_11zon.jpg.webp" },
    ],
    credits: [
      { role: "Editing", name: "Prem Dangar" },
      { role: "Sound Sync", name: "Prem Dangar" },
    ],
  },
  {
    slug: "3d-works",
    title: "3D Works",
    category: "3D Environment & Animation",
    description:
      "A curated collection of fully modeled 3D environments, character animations, and cinematic scenes.",
    overview:
      "This collection showcases various 3D projects, ranging from futuristic cityscapes to intricate mechanical designs. Rendered with meticulous attention to atmospheric depth, material realism, and lighting, the goal is to create worlds that feel immersive and alive.",
    process:
      "The modeling begins in Blender with a focus on modular architecture. Maya is used for character-scale props and detailed hero assets. Texturing is handled in Photoshop with custom procedural elements, and the final renders utilize multi-pass compositing for maximum control over atmospheric effects.",
    software: ["Blender", "Maya", "Photoshop", "After Effects"],
    year: "2024",
    role: "3D Artist",
    videos: [
      { url: "https://youtu.be/3e2BDq4xS2k", label: "Texturing", thumbnail: "/1.png" },
      { url: "https://youtu.be/yFRRnQtPsRY", label: "Environment", thumbnail: "/2.png" },
      { url: "https://youtu.be/n2ud0-fw0rg", label: "Water Sim and Boat", thumbnail: "/3.png" },
      { url: "https://youtu.be/HTmRGCXFBz0", label: "Hero Scene", thumbnail: "/4.png" },
      { url: "https://youtu.be/biHaYPNMiyU", label: "Starship", thumbnail: "/5.png" },
    ],
    credits: [
      { role: "3D Modeling", name: "Prem Dangar" },
      { role: "Texturing", name: "Prem Dangar" },
      { role: "Lighting & Rendering", name: "Prem Dangar" },
    ],
  }
];

