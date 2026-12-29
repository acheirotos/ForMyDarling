/* ============================================================================
   FOREVER, MY DARLING — config.js
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change the names, the dates, the letters, the reasons, the photos…
   everything in the experience reads from here.
   Save → refresh. That's it.
   ==========================================================================*/

window.FMD = {

  /* ─────────────── 1. WHO WE ARE ─────────────── */
  identity: {
    herName:       "Payal",        // her name (used in the secret room & calendar)
    herNickname:   "Darling",             // what the site calls her most often
    myName:        "Vineet",    // how you sign everything. put your name here: "— Aarav"
    herInitial:    "♡",
    myInitial:     "♡",
    birthday:      "06-13",            // MM-DD  → set her real birthday
    anniversary:   "12-26",            // MM-DD  → the day you count from
    startedYear:   2026                // year you started counting
  },

  /* ─────────────── 2. PET NAMES (used everywhere, never spammy) ─────────────── */
 petNames: [
    "Baby",
    "Babe",
    "Darling",
    "Sweetheart",
    "Meri Jaan",
    "Rasmalai",
    "My Love",
    "Princess",
    "Pretty Girl",
    "My Favourite Human",
    "Jaanu",
    "Cutiepie",
    "My Sunshine",
    "Angel"
],

  /* ─────────────── 3. ROTATING WELCOME (dashboard) ─────────────── */
  greetings: [
    "Good evening, meri jaan.",
    "Hello, my pretty little rasmalai.",
    "Someone deserves approximately 10,000 kisses today.",
    "Welcome home, sweetheart.",
    "You're my favourite notification, baby.",
    "Darling, the garden missed you. So did I.",
    "Princess, your universe is ready.",
    "Hi, my love. Sit down. Stay a while.",
    "Babe, today's forecast: 100% chance of being adored.",
    "Back again, my favourite human? Good. I built this for exactly this."
  ],

  /* ─────────────── 4. THE GRAND OPENING ─────────────── */
  opening: {
    line1: "Somewhere between all the stars,\nI found my favourite universe.",
    line2: "Made exclusively for my baby ♡",
    button: "Enter, my darling"
  },

  /* ─────────────── 5. FIFTEEN LOVE LETTERS ─────────────── */
  letters: [
    {
      id: "miss", envelope: "Open when you miss me", flower: "🌹", tint: "rose",
      title: "Open when you miss me",
      body: [
        "My baby,",
        "If you're reading this, the distance got loud. I know that specific ache — the one that shows up in the middle of a normal afternoon, when something small and stupid reminds you of me and suddenly your whole chest is a missing-person poster.",
        "Here's what I want you to remember: missing me is not a hole in your day. It's proof that something real got built. Not everybody gets to miss someone like this. We do.",
        "So count down from ten, slowly, and imagine my hand on the back of your neck the way I do it — thumb moving, no rush, nothing required of you. That's not a memory. That's just me, still there.",
        "And whatever time it is where you are, I promise you this: I'm thinking about you at exactly the same moment. I never really stop. It's not a big dramatic thing. It's just true.",
        "Now go drink some water, eat something warm, and let yourself be loved from a distance for five more minutes."
      ],
      sign: "I'll be there. Always."
    },
    {
      id: "sad", envelope: "Open when you're sad", flower: "🌷", tint: "blush",
      title: "Open when you're sad",
      body: [
        "Sweetheart,",
        "I'm not going to tell you to cheer up. I'm not going to hand you a list of reasons your sadness is irrational. Your feelings are not a debate I want to win.",
        "You are allowed to be sad in front of me. You are allowed to be sad and not explain it. You are allowed to be a whole entire mess for a whole entire evening, and my opinion of you will not move one millimetre.",
        "If I were there right now: I'd sit on the floor next to you. I'd put your feet in my lap. I'd say something mildly wrong so you'd have something to correct. I'd stay quiet when you needed quiet, and I'd stay loud when you needed to be distracted.",
        "And then, eventually, when you were ready, I'd look at you like you were still the best thing that's happened to me — because you would be.",
        "Nothing about today changes what you are to me. Nothing about you has ever needed fixing."
      ],
      sign: "I'm not going anywhere, my love."
    },
    {
      id: "angry", envelope: "Open when you're angry", flower: "🌺", tint: "gold",
      title: "Open when you're angry",
      body: [
        "Darling,",
        "If you're angry with me — good. That means you still care enough to fight properly, and I will never be the person who calls your anger inconvenient.",
        "Say it all. Don't soften it for me. I'd rather have the true, sharp version of you than the edited, polite one. You never have to be low-maintenance to be loved.",
        "And if you're angry at something else — at the day, at people, at how unfair it all is — then I'm on your side by default. Not because I'm blind, but because you're mine and that's how this works.",
        "Take your time. Go for a walk. Throw the metaphorical plate. I'll still be here, and I won't be keeping score.",
        "One thing, though: whatever you're carrying, do not carry it alone for too long. Come back and put it down next to me."
      ],
      sign: "Unconditionally, on the good days and the loud ones."
    },
    {
      id: "insecure", envelope: "Open when you feel insecure", flower: "🌸", tint: "rose",
      title: "Open when you feel insecure",
      body: [
        "Hey. Come here.",
        "Whatever you're looking at in the mirror right now, look at me instead.",
        "You are not the worst thing you believe about yourself. You never were. The voice that picks you apart is the least reliable narrator in your head — and it is not employed by me.",
        "Here is my actual view: you are the best-looking, most magnetic, most unaccountably gorgeous person in every room you walk into, and you don't even have to try. You are stunning in the morning. You are stunning when your hair has given up. You are stunning at your most annoyed.",
        "And it is not just the outside. You are so much more interesting than you think you are, and kinder than a lot of people deserve.",
        "If you're doubting whether you're enough: the question doesn't apply to you. I didn't sign up for a comparison. I signed up for you, specifically, on purpose, again and again."
      ],
      sign: "Chosen. Still. Obviously."
    },
    {
      id: "sleep", envelope: "Open when you cannot sleep", flower: "🌙", tint: "midnight",
      title: "Open when you cannot sleep",
      body: [
        "My love, put the phone down slightly, but not all the way.",
        "Here's what we're going to do. Breathe in for four. Hold for four. Out for six. Again. Slower this time. Your body is not in danger. It's just late.",
        "Now listen, because this is the important part: my whole world is fine right now. It's overnight, and nothing needs you until morning. Whatever you're replaying at 2 a.m. is a rerun — you've already survived that episode.",
        "Imagine you're lying with your back to my chest, my arm over you, my voice near your ear saying something completely unremarkable like \"sleep, baby, we'll deal with it tomorrow.\"",
        "Your brain thinks staying awake is protecting you. It isn't. I'm keeping watch. You're allowed to stop.",
        "Goodnight, sweetheart. I'll be here when you open your eyes."
      ],
      sign: "Sweet dreams, my favourite human."
    },
    {
      id: "hug", envelope: "Open when you need a hug", flower: "🤍", tint: "ivory",
      title: "Open when you need a hug",
      body: [
        "Baby, this letter is a hug with terrible timing.",
        "So let's do it properly. Not the polite social hug. The real one. The one where I hold you a second longer than necessary, and then another second after that, and you stop having to hold yourself together so tightly.",
        "The kind where you press your forehead into my shoulder and I put one hand on your back and only let go when you loosen first. Nothing needs to be said. That's the whole point of it.",
        "You carry so much more than people ask you to. I see it. I don't need you to be strong to prove something to me.",
        "Until I can actually do it — hold one hand across your chest, the other on your arm, squeeze, breathe out. Now you're hugged. Partially. The rest is pending."
      ],
      sign: "Pending. Coming soon. Taking forever. Love you."
    },
    {
      id: "reassure", envelope: "Open when you need reassurance", flower: "🕯️", tint: "gold",
      title: "Open when you need reassurance",
      body: [
        "Sweetheart,",
        "You want proof. Here is mine, in plain language, with no poetry to hide behind:",
        "I am not looking for an exit. I have never mentally packed a bag. You have never been one option in a list. When I picture my life, you're in the frame, and I don't have to squint to find you.",
        "I will choose you on the boring days. I will choose you when you're difficult. I will choose you when something shinier and easier presents itself, because I've met easier and it wasn't you.",
        "If I am quiet, assume tired. If I am late, assume traffic. If I ever seem distant, ask me — don't start building a whole story out of a mood, meri jaan. You have never once needed to compete, and you never will.",
        "That's the reassurance. It doesn't expire."
      ],
      sign: "Still choosing you. Every day. On purpose."
    },
    {
      id: "lonely", envelope: "Open when you feel lonely", flower: "💫", tint: "blush",
      title: "Open when you feel lonely",
      body: [
        "My darling,",
        "Lonely is a weather, not your address. It will pass over. It always does.",
        "But I know weather can soak you right through, so here's what I want to say: there is a version of you living permanently in someone else's days. You turn up in the middle of my traffic jams. You turn up in songs. You turn up when somebody laughs the wrong way, and my brain says no, hers is better.",
        "You are not a person who has to be in the room to be present. You're in the room with me more often than not, all week, uninvited and completely welcome.",
        "So text me. Voice note me. If you can't, write three lines to me and don't send them — I promise I've written you a hundred.",
        "You're lonely, not alone. There's a difference, and I'm on the other side of it."
      ],
      sign: "In the room with me. Always."
    },
    {
      id: "smile", envelope: "Open when you want to smile", flower: "🌼", tint: "sunny",
      title: "Open when you want to smile",
      body: [
        "Okay, no feelings. Strictly business:",
        "1. You have a snort. I will never forget it. I have tried. It's filed.",
        "2. I once lost an entire debate to you and then thanked you for it. Twice.",
        "3. You do a little face when something is delicious. Like a critic. Like a very smug critic.",
        "4. When you're proud of yourself and trying not to show it, you look slightly criminal.",
        "5. I have genuinely considered getting a second phone just so I could have more notifications from you.",
        "6. You have a specific \"you're being wrong\" voice, and I hear it in my head before I do something stupid. It has prevented several mistakes.",
        "7. The snort again.",
        "You're smiling. I can tell from here. Don't lie to me, baby."
      ],
      sign: "Told you I'm funny. — love, me."
    },
    {
      id: "kiss", envelope: "Open when you want a kiss", flower: "💋", tint: "rose",
      title: "Open when you want a kiss",
      body: [
        "Well, now. Hello.",
        "For the record, I've arranged a small delivery. One on your forehead (the classic). One on your cheek, right where your smile starts (advanced). One on your closed eyelid (you'll make a face, I know you will). One on your neck when you're not expecting it (you'll shiver, and I'll get ideas).",
        "And one properly — the kind that interrupts whatever you were about to say. The kind where you forget your sentence halfway. The kind with a hand in your hair, holding you exactly where I want you.",
        "You've got quite a collection now. I'd like them returned, in person, in full.",
        "Come here, darling. Free refills."
      ],
      sign: "Mwah. Your fault entirely."
    },
    {
      id: "badday", envelope: "Open when you're having a bad day", flower: "🥀", tint: "wine",
      title: "Open when you're having a bad day",
      body: [
        "My love,",
        "Today doesn't get a vote on who you are. A bad day is a bad day. It's not a verdict on your life, your competence, or whether any of this is working.",
        "Nobody will be thinking about this week in a year. Not the world, and definitely not me.",
        "You do not need to salvage today. You need to survive it, gently, and let tomorrow be a separate event. There is no one keeping a tally.",
        "Do the smallest possible next thing. Water. Food. Shower. Bed. That's the whole to-do list, and you can do it in that order or any order, with zero dignity required.",
        "Also, if part of today was your fault: I still adore you. If part of today was someone else's fault: unrepentantly on your side.",
        "We'll fix everything that's fixable later. Tonight, you're just mine and that's a job well done."
      ],
      sign: "Tomorrow is a different day. I'll be there too."
    },
    {
      id: "motivation", envelope: "Open when you need motivation", flower: "✨", tint: "gold",
      title: "Open when you need motivation",
      body: [
        "Princess,",
        "You are the kind of person who does hard things quietly and doesn't tell anyone how hard they were. I notice, so let me say it back to you:",
        "You are capable of far more than your bad moments suggest. You have already built things — habits, mindsets, relationships, a whole self — that didn't exist a few years ago. That wasn't luck. That was you.",
        "So don't wait for the mood. Moods are unreliable advisors. Do a ridiculous small version of the thing. Half a page. Two minutes. Nothing that requires a speech.",
        "And when you fail at it — because sometimes you will, and so do I — you don't lose the point. You just start a new line.",
        "I believe in the version of you that exists when you're not being watched. I've met her. She's formidable."
      ],
      sign: "Proud of you. Go be unreasonable."
    },
    {
      id: "love", envelope: "Open to know how much I love you", flower: "❤️", tint: "wine",
      title: "How much I love you",
      body: [
        "Sweetheart,",
        "I tried to do this with numbers and ran out of them.",
        "I love you past the point where it's convenient. I love you on the ordinary days, in between grocery lists, in the unglamorous middle of things. I love you not for what you do for me, though you do a lot — but because some part of the world only makes sense with you in it.",
        "It's the kind of love that doesn't need a candlelit dinner to prove itself. It's the kind that shows up as: \"Have you eaten?\" and \"Text me when you get there,\" and \"I'll handle it,\" and \"You can be sad, I'm not going anywhere.\"",
        "If you lined up every good thing that's happened to me, you'd be in the line and then the line would just be about you.",
        "You are the best thing I've ever said yes to. I'd say yes again tonight, tomorrow, and every time it's asked."
      ],
      sign: "More than the words, always."
    },
    {
      id: "birthday", envelope: "Open on your birthday", flower: "🎂", tint: "gold",
      title: "Happy birthday, my love",
      body: [
        "Happy birthday, my baby. Happy birthday to the person the whole of me rearranged its life for.",
        "Twenty-something years ago the world got its best delivery, and it didn't even say thank you loudly enough. I'm saying it now, on behalf of everyone who's been walking around not knowing how lucky they are.",
        "Here's my wish for you this year: that you stop apologising for taking up space. That you get the kind of sleep that fixes things. That something you've been quietly hoping for happens without you having to over-explain why it matters.",
        "And here's my promise: more of the good stuff — more spontaneous plans, more of me showing up, more nights that run too long. I'll try to be the kind of person who deserves the front seat of your year.",
        "You're older. You're better. You're still, impossibly, mine to celebrate.",
        "Blow out the candles slowly. I already got my wish."
      ],
      sign: "The luckiest one here. Happy birthday, princess."
    },
    {
      id: "remember", envelope: "Open when you want to remember us", flower: "📷", tint: "rose",
      title: "When you want to remember us",
      body: [
        "Close your eyes. Here we are:",
        "The first time you laughed so hard you couldn't finish your sentence — I remember deciding I'd spend a long time trying to make that happen again.",
        "The version of us at the end of a long day, both too tired to be charming, sitting in comfortable silence, still choosing to be in the same room.",
        "The small arguments about nothing. The first check-in text after a real one. The way we always find the way back, even when the way back is a bit clumsy.",
        "That night where it was so ordinary — probably food, probably music, probably me being wrong about something — and you looked up and I thought, oh. It's her. It's going to be her.",
        "We are not a highlight reel. We're the whole footage: the boring hours, the good bits, the ones we'd cut if we were cowards. That's the point. That's what makes it ours.",
        "Come back to me any time you need reminding. I'll be in the memory, waiting, exactly as you left me."
      ],
      sign: "Us. On purpose. In every version."
    }
  ],

  /* ─────────────── 6. THE 100 REASONS ─────────────── */
  reasonCategories: [
    { name: "Your beauty", icon: "✿", reasons: [
      "The way light behaves differently when it lands on you.",
      "Your eyes in the middle of an argument — still the softest thing in the room.",
      "The little mark you call a flaw and I call the best part of the map.",
      "How you look at 3 a.m. — unedited, unstyled, unfairly beautiful.",
      "Your hands. Everything they touch gets better.",
      "The curve of your neck when you laugh too hard to stand straight.",
      "Your bare face. Absolutely criminal.",
      "The way your hair refuses to cooperate and wins anyway.",
      "You in my shirt, holding a cup of chai like you own the city.",
      "That split second before you notice I'm staring."
    ]},
    { name: "Your personality", icon: "❁", reasons: [
      "You apologise to furniture.",
      "You have opinions about things nobody else has opinions about.",
      "Your stubbornness — I'd never admit it, but I like losing to it.",
      "You get excited about other people's good news more than your own.",
      "You never pretend to be fine with things that aren't fine.",
      "That quiet loyalty nobody sees but everybody benefits from.",
      "You are brave in the boring, unglamorous ways that actually count.",
      "You forgive people gently, without making them beg.",
      "You laugh at your own jokes before you finish them.",
      "Your honesty, even when your voice shakes a little."
    ]},
    { name: "Your smile", icon: "☺", reasons: [
      "The small one you try to hide behind your hand.",
      "The one that arrives before your eyes catch up.",
      "The full, unselfconscious version — my favourite natural disaster.",
      "The smile you give strangers. I get jealous of strangers.",
      "When you bite your lip to stop it and fail.",
      "Your smile in the photos you hate, which are the ones I love.",
      "The smirk you do when you know you're right.",
      "How it starts in one corner and takes over the whole face.",
      "The one that shows up when you talk about something you love.",
      "Every version. I've been collecting them for years."
    ]},
    { name: "Your laugh", icon: "♪", reasons: [
      "The snort. You hate that I mention the snort. I love the snort.",
      "How it arrives a second before the joke lands.",
      "The silent one where you can't breathe and only clap.",
      "When your laugh turns into a cough and you blame me.",
      "The giggle you think is undignified and I think is holy.",
      "How it fills a room and fixes the acoustics.",
      "The tiny huff when you're trying not to laugh in public.",
      "You laugh at things you've already heard a thousand times.",
      "How it makes the stress leave my shoulders.",
      "That it's the last sound I hear before I fall asleep."
    ]},
    { name: "Your little habits", icon: "✦", reasons: [
      "You check if I've eaten before you check your own messages.",
      "The way you tidy things that belong to other people.",
      "Your two-second pause before you say something honest.",
      "The messages you type and don't send. I'd love every one.",
      "How you always get the last sip and always act surprised.",
      "The face you make reading ingredients you don't understand.",
      "You hum while doing things you're secretly enjoying.",
      "You steal the blanket and then tuck it under my chin.",
      "Your tiny victory dance when something finally works.",
      "How you fall asleep mid-sentence and accuse me of remembering it wrong."
    ]},
    { name: "Your kindness", icon: "🕊", reasons: [
      "You remember what people are afraid of and never use it.",
      "You give the last, best piece like it's a habit, not a decision.",
      "How you treat people who can't do anything for you.",
      "You stay on the phone with someone who needs talking down.",
      "Your patience with people who don't come easy.",
      "You carry other people's secrets like they're fragile.",
      "You notice who isn't okay before they say a word.",
      "You apologise first, even when it isn't your fault.",
      "You defend people who aren't in the room.",
      "You want the world gentler — and you're a whole part of why it is."
    ]},
    { name: "Your intelligence", icon: "✧", reasons: [
      "The way you dismantle an argument without raising your voice.",
      "You ask the second question nobody thinks to ask.",
      "Your solutions to problems that aren't even yours.",
      "How you learn something new and act like it was obvious.",
      "You remember everything. Everything. Except where the keys are.",
      "The way you can tell a whole story with a look.",
      "Your instinct about people, which is almost always right.",
      "How you write — clear, and a little dangerous.",
      "The way you explain hard things like you're holding my hand.",
      "Your mind, which is genuinely my favourite thing to stare at."
    ]},
    { name: "Your uniqueness", icon: "❀", reasons: [
      "There is nobody I can compare you to, and I've tried.",
      "The specific way you see the world, gently biased toward beauty.",
      "How your brain connects two unrelated things and is right.",
      "Your combination of soft and feral, which I cannot explain to anyone.",
      "The playlist of you: every mood inside one human.",
      "You carry the same warmth into every room, like a house key.",
      "The fact that you don't know how rare you are. That's part of it.",
      "How your presence changes the mood of whatever you walk into.",
      "You make things feel romantic by paying attention to them.",
      "One of you in the world, and somehow I got the room with you in it."
    ]},
    { name: "How you make me feel", icon: "♡", reasons: [
      "Like the day finally starts when you speak.",
      "Safe enough to be unimpressive.",
      "Genuinely, embarrassingly proud — I want to tell strangers.",
      "Calm, at exactly the right volume.",
      "Like I'm running out of vocabulary and I don't mind.",
      "Home, which is a big thing to say about a person.",
      "Lucky, in a way that feels unfair to everyone else.",
      "Soft. I have been soft ever since you.",
      "Braver about my own life, because you believe the good version of me.",
      "Loved. Loved on ordinary Tuesdays. Loved with no occasion."
    ]},
    { name: "Little things you don't notice", icon: "✿", reasons: [
      "You tilt your head toward the sun like a plant with an attitude.",
      "You always look before you step onto an escalator.",
      "You whisper along with subtitles.",
      "You rub one thumb against the other when you're thinking.",
      "You twist a strand of hair while you talk.",
      "You take one big breath before starting a story.",
      "Your handwriting leans forward when you're happy.",
      "You press the phone to your cheek like a tiny window.",
      "You re-read the last message before you reply.",
      "You glance at the door when someone interesting walks in. I notice."
    ]}
  ],

  /* ─────────────── 7. THE LOVE JAR — 44 messages ─────────────── */
  jarMessages: [
    "You're my favourite notification, sweetheart.",
    "Rasmalai, you're sweeter than everything.",
    "Baby, I wish I could hug you right now.",
    "Meri jaan, please never underestimate how special you are.",
    "If I had to describe you in one word: inevitable.",
    "Darling, my whole day improved the second you texted.",
    "You are the reason my camera roll is a museum of you.",
    "Babe, I hope you know you're not a maybe in my life. You're the plan.",
    "My love, even my worst days are gentler with you in them.",
    "Pretty girl, someone is going to fall in love with you again today. Me. It's me.",
    "Princess, I would choose you in a room full of better options. Easily.",
    "My favourite human. Out of eight billion. Not even close.",
    "Sweetheart, my favourite sound is still you laughing at your own joke.",
    "You make ordinary evenings feel like festivals, baby.",
    "Meri jaan, the moon is only doing a mediocre job tonight because you're up.",
    "I have a whole list of reasons and you're on every line.",
    "Darling, you are the softest thing that has ever happened to me.",
    "If loving you is a habit, I'm never quitting.",
    "Babe, I don't need a reason to adore you. I have nine hundred anyway.",
    "You + me = the only math I've ever been good at.",
    "Princess, your existence is my favourite coincidence.",
    "My love, I hope today is kind to you. If it isn't, I'll take it personally.",
    "Rasmalai, this heart of mine is basically a fan account about you.",
    "You're not a phase, sweetheart. You're the whole era.",
    "Baby, you looked beautiful in every version of today, including the tired one.",
    "Darling, whatever you're worried about, we'll fix it. Together, obviously.",
    "Pretty girl, your voice is the only notification sound I want.",
    "My favourite human, you're allowed to rest today. Everything can wait.",
    "Meri jaan, I like you in a way that's not entirely reasonable.",
    "Sweetheart, I've decided you're the plot. Everything else is the subplot.",
    "Babe, I'd cross a very annoying city for you. And I have.",
    "You are my favourite what-comes-next.",
    "My love, this is your reminder that you're doing better than you think.",
    "Princess, you deserve roses on a Tuesday, not just on anniversaries.",
    "Darling, even your silences are company.",
    "Baby, I hope you know I brag about you when you're not there.",
    "Sweetheart, my future has your handwriting all over it.",
    "Meri jaan, I keep finding new things to love. It's becoming a problem.",
    "You're the reason I believe in ordinary magic, my love.",
    "Babe, if I could bottle the feeling of you, I'd be the richest man alive.",
    "My favourite human, you are so much more than what they see.",
    "Pretty girl, don't let today convince you of anything untrue about yourself.",
    "Princess, my favourite place is anywhere you're mid-sentence.",
    "Rasmalai, loving you is the easiest difficult thing I've ever done."
  ],

  /* ─────────────── 8. THE LOVE GARDEN ─────────────── */
  garden: {
    flowers: [
      { name: "Rose", feeling: "Desire", glyph: "🌹", hue: "#8C2B4B",
        compliment: "You are the thing I want when I'm being honest with myself." },
      { name: "Peony", feeling: "Softness", glyph: "🌸", hue: "#E9AFC0",
        compliment: "Something in me relaxes when you walk in. That's a whole botanical reaction." },
      { name: "Lily", feeling: "Devotion", glyph: "🤍", hue: "#FFF6F0",
        compliment: "I'm not here for a season. I'm here for the long, quiet kind of love." },
      { name: "Cherry Blossom", feeling: "Passing moments", glyph: "🌼", hue: "#F4C6D4",
        compliment: "You make me want to slow down, because everything with you feels worth noticing." },
      { name: "Jasmine", feeling: "Your scent", glyph: "❀", hue: "#F7E7CE",
        compliment: "One breath of you and my entire nervous system files a complaint about being away." },
      { name: "Tulip", feeling: "Sunny days", glyph: "🌷", hue: "#F0A0AE",
        compliment: "You're the light on the kitchen floor at 8 a.m. You make mornings survivable." },
      { name: "Orchid", feeling: "Rare things", glyph: "✿", hue: "#C77B93",
        compliment: "You're the rarest thing in any collection. Sorry to the collection." },
      { name: "Sunflower", feeling: "Your laugh", glyph: "🌻", hue: "#D8B77A",
        compliment: "Everything in me turns toward that laugh. Embarrassing, honestly." }
    ],
    eternal: {
      title: "The Eternal Rose",
      body: "This one doesn't wilt. Neither does what I feel for you. It's not romantic exaggeration, it's just the only accurate way I know to describe something that keeps resizing itself to fit my whole life.",
      note: "Tap the petals to tend it."
    }
  },

  /* ─────────────── 9. NAUGHTY CORNER ─────────────── */
  naughty: {
    compliments: [
      "You are dangerously pretty and you know it. Put the eyes away.",
      "That thing you do with your lip when you're thinking should be illegal in at least three countries.",
      "You have no idea what you do to me when you say my name like that, do you.",
      "I've seen a lot of beautiful things. I've never had to sit down for any of them before you.",
      "Cute face. Terrible influence. Perfect.",
      "You look so innocent and I know absolutely everything about you.",
      "The audacity of you to just exist like that on a regular weekday.",
      "You should be illegal. I'm serious. There should be paperwork.",
      "You in that light, at this hour, on purpose? That's a crime.",
      "I'm trying very hard to be a gentleman and you're not helping, sweetheart."
    ],
    teases: [
      "Careful, baby. You're giving me ideas.",
      "Say that again but slower. I wasn't done being distracted.",
      "You're doing this on purpose and I'm not even pretending to complain.",
      "If you keep looking at me like that, we're going to have a scheduling problem.",
      "You know exactly what you're doing. Don't act innocent.",
      "I was being romantic and now I'm thinking about your neck. Thanks a lot.",
      "Come closer and say it again. I'll try to be good.",
      "You're lucky you're adorable. Extremely lucky."
    ],
    challenges: [
      "Send me a voice note saying the most dramatic line you can think of. Bonus points for accents.",
      "Go look in the mirror and say \"I'm devastatingly pretty\" out loud. Three times. I want evidence.",
      "Describe me in exactly five words. No adjectives about the face. Good luck.",
      "Send me a photo of the most random thing in your room and I'll find a way to make it about you.",
      "Tell me something you've never said out loud. I'll go first later.",
      "I dare you to use a pet name for me for the next hour. I'll pretend not to like it.",
      "Give me your current top three songs. I'm building a you-shaped playlist."
    ],
    questions: [
      "Be honest: how often do you think about me in a day? Choose carefully.",
      "Where would you kiss me first if I walked in right now?",
      "What's the most attractive thing I do that I don't know I do?",
      "If you could only have one of these forever — my voice, my hands, or my messages — which?",
      "What did you notice about me first? The truth, not the polite version.",
      "What's something you want me to do more of? Say it plainly, darling.",
      "Rate our first kiss. Be brutal. Then apologise.",
      "If I was in the room right now, what's the first thing you'd do?"
    ],
    missScale: [
      "Not much", "A little", "Quite a lot", "Too much", "Unreasonable", "Needs attention"
    ],
    missReplies: [
      "That's what you say now. Send a photo of your face and say it again.",
      "A little is still a lot in dog years.",
      "I miss you at least two levels more. Check your math, baby.",
      "Too much is exactly the correct amount.",
      "Physically unreasonable? Good. Come here, I'll fix the physics.",
      "Needing attention is my favourite diagnosis. I'll be there in five minutes and by five minutes I mean I wish."
    ]
  },

  /* ─────────────── 10. THE LOVE ARCADE ─────────────── */
  arcade: {
    quiz: [
      { q: "How many kisses do you deserve, minimum?", a: ["Ten, I'm reasonable", "A hundred, I've been good", "Infinity, I'm the whole package", "However many you can give"], correct: 2,
        right: "Correct. Infinite. The system has no upper bound and neither do I." },
      { q: "What's my favourite thing about your face?",
        a: ["The eyes", "The smile", "All of it, this is a trap", "My left eyebrow"], correct: 2,
        right: "Right answer. I refuse to choose between features. It's a hostile question." },
      { q: "Which one of these is my weakness?",
        a: ["When you laugh", "When you say my name", "When you're sleepy", "All three, obviously"], correct: 3,
        right: "All three. You're good at this. Suspiciously good." },
      { q: "What happens when you're away for too long?",
        a: ["I get productive", "I become unbearable", "I write you letters", "Both B and C"], correct: 3,
        right: "Both. Unbearable and sentimental. That's the whole man." },
      { q: "What's the plan for us?",
        a: ["Something boring and safe", "A long, excellent, unpunctual life", "Who knows, I'm spontaneous", "Every lifetime, on purpose"], correct: 3,
        right: "Every lifetime. On purpose. That's the only plan I've ever kept." },
      { q: "Am I allowed to be your favourite person?",
        a: ["Obviously", "You already are", "Stop, you'll make me shy", "All options valid"], correct: 3,
        right: "All options accepted. You didn't need to play to win this one." },
      { q: "What do I notice first when you're in a room?",
        a: ["Your clothes", "Your perfume", "The volume of you — you fill the air", "Your shoes"], correct: 2,
        right: "The volume of you. You don't enter rooms, you change their weather." },
      { q: "If I could give you anything right now, what would you take?",
        a: ["Something expensive", "A really good nap", "Your hand, all day", "A plane ticket"], correct: 2,
        right: "My hand, all day. Then the nap. Then I'd bring you a snack." }
    ],
    wheel: [
      { label: "One kiss", reply: "Delivered. On the cheek first, obviously, before the proper one." },
      { label: "A hug that lasts", reply: "The long one. The one where neither of us moves first." },
      { label: "A compliment", reply: "You have the kind of face poets invented themselves for, and they were right." },
      { label: "A whole love letter", reply: "Open the Letters room — whichever letter your instinct reaches for is the one I wrote for today." },
      { label: "Voice note", reply: "Imagine me saying your name slowly, then \"I miss you\", then nothing for three seconds. That's the note." },
      { label: "A song from me", reply: "Find the music player, darling. Whatever's playing is what I'd have put on." },
      { label: "A dare", reply: "Naughty Corner. Choose a challenge. I'll be thinking about you doing it." },
      { label: "Dinner, mine", reply: "You say the word and the table's yours. I'll even be charming." }
    ],
    find: {
      title: "Find My Favourite Girl",
      hintNew: "One card hides her. Look for the one that feels warm.",
      wrong: ["Not her — my girl doesn't flicker like that.", "Cold. Try again, baby.", "That one's a stranger. Mine is softer.", "Wrong. Mine would never be that quiet."],
      win: "There you are. Found you first try. Obviously."
    }
  },

  /* ─────────────── 11. OUR MEMORIES (replace the images!) ─────────────── */
  memories: [
    { img: "assets/images/memory-1.jpg", title: "Our first proper photograph", date: "add a date", caption: "Replace this with the picture of us you'd save first." },
    { img: "assets/images/memory-2.jpg", title: "The celebration", date: "add a date", caption: "A stand-in for that night — champagne, roses, no evidence we were there." },
    { img: "assets/images/memory-3.jpg", title: "That garden we walked", date: "add a date", caption: "Add the photo from the day the world felt quieter than usual." },
    { img: "assets/images/rose.jpg", title: "The rose you liked", date: "add a date", caption: "Which rose was it? Put the real one here." },
    { img: "assets/images/lilies.jpg", title: "White flowers, your favourite", date: "add a date", caption: "Swap this for a photo of something she actually carried home." },
    { img: "assets/images/secret.jpg", title: "The letter I wrote you", date: "add a date", caption: "Photograph the real one and it lives here forever." }
  ],

  /* ─────────────── 12. THE FUTURE WITH YOU ─────────────── */
  future: [
    { icon: "✈️", title: "A city neither of us has been to", note: "One suitcase each, no itinerary, first thing we eat is whatever smells best on that street." },
    { icon: "🌊", title: "The sea at an unreasonable hour", note: "Cold water on purpose. You'll scream. I'll laugh, which won't help." },
    { icon: "🍜", title: "Cook something far too ambitious", note: "The kitchen becomes a crime scene. The story is worth more than dinner." },
    { icon: "🎬", title: "A whole weekend of films", note: "Three we love, one terrible, and you fall asleep during the one you chose." },
    { icon: "🌷", title: "A garden that's actually ours", note: "You'll name the plants. I'll forget the names and pretend I didn't." },
    { icon: "🎶", title: "A playlist for a long drive", note: "You DJ, I complain about one song, you play it again to annoy me." },
    { icon: "🕯️", title: "One incredibly ordinary Tuesday", note: "Held up as proof that I don't need an occasion to adore you." },
    { icon: "📸", title: "A photo of us we're both happy with", note: "Currently does not exist. This is a promise of the search." },
    { icon: "🏡", title: "A place with your tea cup in it", note: "Not a big house. A warm one. Your cup lives next to mine." },
    { icon: "♡", title: "Every lifetime, on purpose", note: "The long game. The one I'm betting my whole life on. You know the odds." }
  ],

  /* ─────────────── 13. THE CALENDAR (MM-DD or YYYY-MM-DD) ─────────────── */
  calendarEvents: [
    { date: "02-14", title: "Her birthday", icon: "🎂", type: "birthday", note: "Set the real date in config.js → identity.birthday. This day should be a whole week long." },
    { date: "11-09", title: "Our anniversary", icon: "♡", type: "anniversary", note: "The day the counting started. Set it in identity.anniversary." },
    { date: "10-12", title: "Rose day", icon: "🌹", type: "moment", note: "Because I invented it: one rose, no reason, whatever the weather." },
    { date: "05-05", title: "Kiss day", icon: "💋", type: "moment", note: "Mandatory. Non-negotiable. Bring your face." },
    { date: "12-24", title: "Midnight walk", icon: "🌙", type: "moment", note: "Cold air, warm hands. The plan for whenever we can manage it." },
    { date: "03-21", title: "The first day of spring", icon: "🌸", type: "moment", note: "The garden's official opening day. Everything starts again." }
  ],

  /* ─────────────── 14. SECRET ROOM ─────────────── */
  secret: {
    clue: "There is a small, glowing heart somewhere on this page. It has been watching you the whole time. Tap it five times and it will stop pretending to be decoration.",
    lockHover: "not that one, baby…",
    letter: [
      "You found it.",
      "I didn't put anything in here for the world. There's no audience. This is the part of the site I built specifically for the possibility that you'd be curious enough to tap a decorative heart five times.",
      "That's the whole reason I love you, if I had to compress it into one sentence: you look closer than other people do. You notice. You ask the second question. You find the hidden rooms.",
      "So here's something I've never said out loud: I'm not doing this to be loved back. I'm doing this because the impulse to make things for you is completely involuntary at this point. I'd be doing it if you never opened the link.",
      "You are the secret room. The best parts of me are behind a door only you've walked through.",
      "Stay a while. Nobody knows you're in here but me."
    ],
    photo: "assets/images/secret.jpg",
    voiceNote: "",                       // ← put a file path here: "assets/music/voice-note.mp3"
    voiceFallback: "No recording here yet. Add your own voice to assets/music/voice-note.mp3 and set secret.voiceNote in config.js — this is where it should play, and it should be the last thing not yet built on this whole page.",
    letter2: "P.S. If you're reading this at some ungodly hour, go to sleep. I'll still be a secret room tomorrow."
  },

  /* ─────────────── 15. GRAND FINALE ─────────────── */
  finale: {
    lines: [
      "Out of all the people,",
      "all the places,",
      "and all the possibilities…"
    ],
    body: "I'm really glad my universe found yours.",
    love: "I love you, my darling.",
    sign: "Always your baby. ♡",
    button: "One more kiss?",
    kissEcho: ["again.", "and again.", "one more, then.", "you're addicted now."]
  },

  /* ─────────────── 16. MUSIC (generative — no files needed) ─────────────── */
  songs: [
    { title: "Midnight Garden", artist: "for you, always", mood: "garden", src: "" },
    { title: "Rasmalai (Sweet Slow)", artist: "for you, always", mood: "warm", src: "" },
    { title: "Every Lifetime", artist: "for you, always", mood: "night", src: "" }
  ],

  /* ─────────────── 17. LITTLE SURPRISES ─────────────── */
  surprises: [
    { title: "A hidden compliment", glyph: "🎁", text: "You have a specific way of saying \"I'm fine\" that has never once meant you were fine. I'm not going anywhere, so put it down." },
    { title: "A future flash", glyph: "✧", text: "Imagine it's raining and we're both too lazy to run, so we get soaked. You laugh. I buy us something hot. That's the future I'm aiming at." },
    { title: "The reason for today", glyph: "✿", text: "Today's reason is: the way you say my name when you want something and you're trying to be subtle about it. You're not subtle. It works anyway." },
    { title: "A promise", glyph: "♡", text: "I promise I will never make you beg for attention. You'll never have to compete with a phone in my hand." },
    { title: "A tiny confession", glyph: "🌙", text: "Sometimes I re-read our messages when I'm going to sleep. I've never told you that because it makes me sound ridiculous. It is ridiculous. It's still true." },
    { title: "Something silly", glyph: "✨", text: "You are officially the most distracting person I've ever been in a relationship with, and I'd like to register a formal complaint which you should come in person to discuss." },
    { title: "A wish for you", glyph: "🕯", text: "I hope you get one completely self-indulgent day this week and take it without apologising to anyone. That includes me." },
    { title: "A note about your face", glyph: "👀", text: "You're going to look at yourself in the mirror today and think something unkind. I'd like to officially overrule it. Signed, someone with excellent taste." },
    { title: "The thing I never say", glyph: "🤍", text: "You're the person I want to be better for. Not out of fear — because you make the good version of me feel like an actual possibility." }
  ]
};
