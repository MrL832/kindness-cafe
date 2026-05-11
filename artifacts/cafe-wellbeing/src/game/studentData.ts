import { StudentTemplate } from './types';

export const STUDENT_TEMPLATES: StudentTemplate[] = [
  {
    id: 'maya',
    name: 'Maya Chen',
    faceColor: '#F4C5A5',
    hairColor: '#2C1810',
    clothesColor: '#E8A87C',
    stressType: 'exams',
    favoriteDrink: 'chamomile_tea',
    firstVisitLines: [
      "Oh! Hi there. I'm Maya. Sorry, I'm a bit scattered — my maths exam is on Friday and I've barely slept.",
      "This café is the only quiet place I can actually think. Everything at home is so... loud.",
      "I just need a moment where I'm not thinking about derivatives. Does that make sense?",
      "I wish I could just slow down for a bit. Something calming would really help right now.",
    ],
    repeatVisitLines: [
      [
        "Hey again! You remembered me? That's so nice.",
        "I've been here every day this week. My study notes are basically wallpaper at this point.",
        "My grandma used to make me this drink whenever I was stressed. Something herbal and soft.",
        "I keep thinking about that. A warm mug. Just sitting with her in her kitchen.",
      ],
      [
        "Maya's back! I made it through the exam. I didn't fail, which... honestly exceeded expectations.",
        "I've been thinking — this place actually helped me get through it. Just having somewhere to breathe.",
        "You always seem to know what I need before I do. That's a real gift, you know?",
      ],
      [
        "I told my study group about this café. Hope that's okay — you might get a small invasion soon.",
        "Thank you for always being here. I mean it. It sounds silly but knowing this place exists helps.",
      ],
    ],
    drinkAcceptedLines: [
      "Chamomile tea! This is exactly what I needed. How did you know?",
      "Just the smell of it is already helping. Thank you. Really.",
    ],
    drinkWrongLines: [
      "Oh! I haven't tried this before. That's really sweet of you to choose something for me.",
      "Thank you — I appreciate you thinking of me.",
    ],
    tableLines: [
      [
        "Do you know what's strange? I actually feel calmer now. Like the panic has gone quiet.",
        "Maybe I'll pass after all. Or maybe I won't. Either way... I'll be okay.",
      ],
      [
        "I've been writing in my journal more lately. Things I want to remember. Moments like this one.",
        "Small things matter. I think I used to forget that.",
      ],
      [
        "My grandma says: 'Drink something warm before you decide anything.' She's usually right.",
        "I think I finally understand what she meant.",
      ],
    ],
    journalNotes: [
      'Stressed about maths exam on Friday',
      'Mentioned wanting something calming',
      'Grandmother used to make her herbal tea when stressed',
      'Comes here to find quiet',
    ],
  },
  {
    id: 'theo',
    name: 'Theo Baxter',
    faceColor: '#E8C49A',
    hairColor: '#8B4513',
    clothesColor: '#7BA7BC',
    stressType: 'homesickness',
    favoriteDrink: 'hot_chocolate',
    firstVisitLines: [
      "Hi. I'm Theo. First time in here — someone told me it was cosy.",
      "I moved here for sixth form. First time away from home and it's... bigger than I thought it would be.",
      "Not the school — just, you know. The feeling of being somewhere new.",
      "My mum used to make something warm for me whenever I had a rough day. I keep thinking about that.",
    ],
    repeatVisitLines: [
      [
        "Hey! I was hoping you'd be here.",
        "I called home last night. Just hearing my mum's voice helped, but then it hurt more after.",
        "She asked if anyone had been kind to me. I said yes. I was thinking of here.",
        "She makes this thick, sweet hot chocolate when I'm sad. I can practically smell it from here.",
      ],
      [
        "I'm starting to find my feet a bit. Still homesick but less like drowning, more like... wading.",
        "I made a friend last week. Actually a proper one. We sat in the library for three hours just talking.",
        "Small things. You learn to collect them.",
      ],
      [
        "I'm bringing James here next time — the friend I mentioned. He needs to meet this place.",
        "You've been a constant here. More than you know.",
      ],
    ],
    drinkAcceptedLines: [
      "Hot chocolate... this is just like home. Thick and warm and sweet.",
      "I didn't expect to feel this much from a drink. Thank you. Genuinely.",
    ],
    drinkWrongLines: [
      "Oh! Thank you for choosing something for me. That was kind.",
      "I'll try anything once. Especially when someone picks it just for me.",
    ],
    tableLines: [
      [
        "Sometimes I think homesickness isn't really about the place. It's about being known.",
        "Here, someone knows my name. That helps more than I can say.",
      ],
      [
        "My mum texted me today. Just a meme. But I cried a little bit. Happy crying.",
        "I think she knows I'm finding my way.",
      ],
      [
        "I wrote her a letter. An actual paper letter. She loves those.",
        "I told her someone here reminds me of her. The way they notice things.",
      ],
    ],
    journalNotes: [
      'Moved here for sixth form — first time away from home',
      'Homesick, missing his mum especially',
      "Mum makes him warm drinks when he's sad",
      'Mentioned something thick, sweet and comforting',
    ],
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    faceColor: '#D4A989',
    hairColor: '#1A0A00',
    clothesColor: '#9B8BB4',
    stressType: 'loneliness',
    favoriteDrink: 'matcha_latte',
    firstVisitLines: [
      "Oh — hi! Sorry, I didn't see you there. I'm Priya.",
      "I've been sitting alone a lot lately. It's strange being lonely when you're surrounded by people.",
      "I'm not shy, I just don't know how to... start. Everyone already seems to know each other.",
      "I've been trying new things, to push myself out of my bubble. Little experiments.",
    ],
    repeatVisitLines: [
      [
        "You remembered my name! Sorry — I'm just not used to that.",
        "I sat with some people at lunch yesterday. It was a bit awkward but also... good?",
        "I've been trying more new things. Adventurous things. Food, drinks, routes home.",
        "It makes me feel like myself. Like someone who's curious, not just quiet.",
      ],
      [
        "I joined the photography club. There were only four of us but that's enough.",
        "One of them asked if I wanted to go to the park on Saturday. I said yes.",
        "That's a first for me in a while. Saying yes to something.",
      ],
      [
        "The photography club went to three more people. We photograph birds, mostly.",
        "I'm not lonely anymore. Or at least, not all the time.",
        "You were one of the first people to make me feel seen. I won't forget that.",
      ],
    ],
    drinkAcceptedLines: [
      "Matcha latte! I've always wanted to try one — thank you for choosing it for me!",
      "This is exactly the kind of adventure I needed. It's beautiful and a bit earthy.",
    ],
    drinkWrongLines: [
      "How kind of you to choose something! I like trying whatever comes.",
      "Thank you. Any drink tastes better when someone picked it with you in mind.",
    ],
    tableLines: [
      [
        "I took a photo of this cup. For my journal.",
        "Collecting small beautiful things. It's a whole practice.",
      ],
      [
        "I think the hardest thing about loneliness is pretending you're fine.",
        "This place let me stop pretending for a little while.",
      ],
      [
        "I'm going to draw this room later. The light in here is incredible.",
        "Can I show you the sketch next time?",
      ],
    ],
    journalNotes: [
      "Feels lonely even surrounded by people",
      'Trying new things to push herself out of her shell',
      'Curious and adventurous by nature',
      'Mentioned wanting to try something new and different',
    ],
  },
  {
    id: 'sam',
    name: 'Sam Rivers',
    faceColor: '#C9956A',
    hairColor: '#4A3728',
    clothesColor: '#5B8C5A',
    stressType: 'exams',
    favoriteDrink: 'coffee',
    firstVisitLines: [
      "Hey. I'm Sam. Don't mind the under-eye bags — revision hasn't been kind.",
      "I've been averaging four hours of sleep this week. Which is probably not ideal.",
      "I've been surviving on caffeine honestly. Shouldn't, but desperate times.",
      "Three essays, one presentation, and a physics test all within ten days. Somehow.",
    ],
    repeatVisitLines: [
      [
        "Oh thank goodness, a familiar face. I am barely holding it together.",
        "I handed in the philosophy essay at 11:58 PM. Two minutes to spare.",
        "The sleep deprivation is getting poetic at this point. I dreamed in essay format.",
        "All I need is something strong. Something that says: you can do this.",
      ],
      [
        "I slept eight hours last night. EIGHT. I cried a little when I woke up.",
        "Turns out I'm actually funny when I'm not exhausted. Who knew.",
        "Still stressed, but like... a normal amount of stressed. Human-sized stress.",
      ],
      [
        "I told my mum I've been managing better. She didn't believe me at first.",
        "Coming here is part of my routine now. Part of how I manage.",
        "Thank you for always having what I need ready.",
      ],
    ],
    drinkAcceptedLines: [
      "Coffee. Bless you. Bless this cup. Bless everything.",
      "This is going straight into my bloodstream. Thank you, honestly.",
    ],
    drinkWrongLines: [
      "Oh! Something different. I'll take any kindness right now.",
      "Thank you. You're a good person. I mean that.",
    ],
    tableLines: [
      [
        "I make lists to feel in control. The list is currently three pages long.",
        "But I crossed one thing off. That counts.",
      ],
      [
        "I think I'm going to be okay. I say that a lot. But I think I mean it now.",
        "Caffeine and kindness. That's the formula.",
      ],
      [
        "I'm thinking of writing something — not for a grade, just for me.",
        "Haven't done that in years. Maybe that's a good sign.",
      ],
    ],
    journalNotes: [
      'Struggling with exam overload and sleep deprivation',
      "Relies on caffeine to get through — 'surviving on it'",
      'Has three essays, a presentation and a physics test due',
      "Mentioned needing something strong",
    ],
  },
  {
    id: 'lily',
    name: 'Lily Park',
    faceColor: '#F0C8A0',
    hairColor: '#1A1A2E',
    clothesColor: '#F4A261',
    stressType: 'friendships',
    favoriteDrink: 'lemonade',
    firstVisitLines: [
      "Hi! I'm Lily. Sorry if I seem distracted — I'm in the middle of some friend drama.",
      "Nothing huge, just... one of my closest friends said something that really stung.",
      "And now everything feels a bit tangled. You know when you can't tell who's in the wrong?",
      "I need something fresh. Like a reset button. Something bright.",
    ],
    repeatVisitLines: [
      [
        "Hey! I talked to Jade — we sorted it out mostly. It's still a bit awkward.",
        "But we said the real things, the things we'd been avoiding. That felt good.",
        "I feel lighter. Not completely, but lighter.",
        "I keep thinking: something bright to mark a fresh start.",
      ],
      [
        "Jade and I are properly okay again. Better, even — we know things we didn't before.",
        "Friendships are weird. They grow by nearly breaking sometimes.",
        "I'm in a good place right now. Which feels fragile to say but I'll say it anyway.",
      ],
      [
        "I'm bringing Jade here next week. She'll love it.",
        "You played a small part in that, I think. Having somewhere soft to land.",
      ],
    ],
    drinkAcceptedLines: [
      "Lemonade! YES. This is exactly it — bright and tangy and alive!",
      "It tastes like a fresh start. Thank you, this is perfect.",
    ],
    drinkWrongLines: [
      "Oh that's so sweet! Thank you for choosing something for me.",
      "I'll try anything once. Thank you.",
    ],
    tableLines: [
      [
        "I wrote Jade a letter. Not a text — an actual letter.",
        "I said everything I'd been too scared to say. It felt really brave.",
      ],
      [
        "You know what helped? Just having somewhere to sit and feel things without judgement.",
        "This place does that.",
      ],
      [
        "I think kindness is the answer to most things. I forget that sometimes.",
        "Then I remember.",
      ],
    ],
    journalNotes: [
      'Going through friend drama — feeling hurt by something a friend said',
      'Wants a fresh start, something bright and refreshing',
      'Very expressive and warm when comfortable',
    ],
  },
  {
    id: 'kai',
    name: 'Kai Osei',
    faceColor: '#C8A882',
    hairColor: '#0D0D0D',
    clothesColor: '#819171',
    stressType: 'identity',
    favoriteDrink: 'mint_tea',
    firstVisitLines: [
      "Oh. Hello. I'm Kai. I come here when I need to think.",
      "Everyone seems to have their futures sorted. Like they got a memo I didn't receive.",
      "People keep asking what I want to do with my life. I don't know yet. Is that allowed?",
      "I just want something genuine right now. Simple and honest.",
    ],
    repeatVisitLines: [
      [
        "Hey. I've been thinking about what you said last time. Or... what you didn't say.",
        "You just listened. That was more useful than most advice I've been given.",
        "I'm trying to care less about what other people's versions of success look like.",
        "Something honest. Something I actually want.",
      ],
      [
        "I started a blog. Nothing anyone else would care about — just my thoughts.",
        "Turns out I have quite a lot of them. Thoughts, I mean.",
        "It feels like finding a frequency. Like tuning into something real.",
      ],
      [
        "Someone commented on the blog. A stranger. They said it helped them.",
        "That's all I needed to hear, I think. That something I made was useful to someone.",
        "Thank you for making space for me to figure that out.",
      ],
    ],
    drinkAcceptedLines: [
      "Mint tea. Clean. Clear. Honest. Yes.",
      "This is exactly what I meant when I said genuine. Thank you.",
    ],
    drinkWrongLines: [
      "Oh! Thank you for picking something. I like that you chose.",
      "Kindness like this is rare. I appreciate it.",
    ],
    tableLines: [
      [
        "I wrote about not knowing what I want. Someone said it was brave.",
        "I don't know if it was brave. It was just true.",
      ],
      [
        "I think honesty is a form of courage. One I'm still learning.",
        "This tea helps me think clearly. So do conversations that ask nothing of you.",
      ],
      [
        "I'm going to be okay, you know? I think I've known that for a while.",
        "It just helps to have quiet places where okay is enough.",
      ],
    ],
    journalNotes: [
      "Feels pressure to have life figured out",
      "Just wants to feel genuine and not perform for others",
      "Thoughtful and quiet — needs space to think",
      "Mentioned wanting something simple and honest",
    ],
  },
  {
    id: 'noah',
    name: 'Noah Walsh',
    faceColor: '#F2C9A0',
    hairColor: '#5C4033',
    clothesColor: '#C9A0DC',
    stressType: 'performance',
    favoriteDrink: 'chamomile_tea',
    firstVisitLines: [
      "Hey! I'm Noah. Ha. I'm fine. Totally fine.",
      "I have a presentation tomorrow and my hands have not stopped shaking since Tuesday.",
      "I keep running it through my head and it goes wrong every time. In my head.",
      "I just need something to settle my nerves. If that's even possible.",
    ],
    repeatVisitLines: [
      [
        "I did it! The presentation! I didn't pass out!",
        "My voice only shook for the first thirty seconds and then it kind of... steadied.",
        "Someone came up afterwards and said they really related to what I said. I nearly cried.",
        "I still want something calming — habit now, I think. Or maybe just because I like it.",
      ],
      [
        "I'm doing drama club now. Voluntarily. Apparently I wanted MORE things to be nervous about.",
        "But it's different nervous. The good kind. The one that means something matters.",
        "I'm learning that courage isn't the absence of fear. It's the shaky voice that keeps going.",
      ],
      [
        "I had a solo in the winter concert. My mum filmed it.",
        "She said she could hear how much I meant it. That's everything.",
        "You helped me get here. Steady cups for shaky hands.",
      ],
    ],
    drinkAcceptedLines: [
      "Chamomile tea... I can feel my shoulders dropping just looking at it.",
      "Thank you. I can already breathe better. This is exactly right.",
    ],
    drinkWrongLines: [
      "Oh thank you! Something new. I'll try anything.",
      "You're so thoughtful. I really needed this today.",
    ],
    tableLines: [
      [
        "The thing about performance anxiety is everyone can see it but they're all too polite to say.",
        "Having one person just... treat you normally. It helps so much.",
      ],
      [
        "I practised in front of my mirror for two hours. I looked ridiculous.",
        "But I also looked kind of okay? Which was new.",
      ],
      [
        "I think I've been afraid of being seen. Actually seen, not performed at.",
        "This place lets me just exist. Thank you for that.",
      ],
    ],
    journalNotes: [
      "Severe performance anxiety — hands shaking before a presentation",
      "Needs something to calm his nerves",
      "Very self-aware and sweet despite the anxiety",
      "Mentioned something herbal and settling",
    ],
  },
  {
    id: 'zara',
    name: 'Zara Ahmed',
    faceColor: '#D4A882',
    hairColor: '#0F0A00',
    clothesColor: '#87CEEB',
    stressType: 'identity',
    favoriteDrink: 'hot_chocolate',
    firstVisitLines: [
      "Oh — are you talking to me? Sorry. I'm Zara.",
      "I'm not used to people noticing me, honestly. I tend to blend into things.",
      "It's not a complaint. Just an observation. I've been quite invisible lately.",
      "I just want something warm. Like a hug in a cup, if that's not too strange to say.",
    ],
    repeatVisitLines: [
      [
        "You noticed me again. That keeps being surprising.",
        "I've been thinking about what it means to be seen. It sounds small but it's not.",
        "My mum says I'm like wallpaper — I go unnoticed until someone really looks.",
        "She means it kindly. She says it makes me good at observing. I want something warming.",
      ],
      [
        "Someone asked for my opinion in class today. Not just mine — but they looked at me first.",
        "I said something. A good something. People nodded.",
        "Maybe I've been making myself smaller than I need to be.",
      ],
      [
        "I started speaking up more. It's terrifying. But the silence was lonelier.",
        "You were part of what changed. Somewhere to be seen without needing to perform.",
        "I won't forget this place.",
      ],
    ],
    drinkAcceptedLines: [
      "Hot chocolate... this IS like a hug. This is the nicest thing that's happened all week.",
      "Warm and sweet and comforting. Yes. Thank you so much.",
    ],
    drinkWrongLines: [
      "Oh! Thank you for choosing something for me. That's really kind.",
      "I appreciate that you thought of me. That means a lot.",
    ],
    tableLines: [
      [
        "I've been writing down moments when I feel seen. This café is on the list.",
        "Twice now. Three times after today.",
      ],
      [
        "I think I've been apologising for taking up space. Literally saying sorry when I sit down.",
        "I'm trying to stop. To just sit.",
      ],
      [
        "Thank you for always making eye contact when you take my order.",
        "It sounds small. It isn't.",
      ],
    ],
    journalNotes: [
      'Feels invisible and overlooked',
      'Quiet and observant — blends into the background',
      "Mentioned wanting something like 'a hug in a cup'",
      'Very warm when comfortable',
    ],
  },
];
