/**
 * ============================================================================
 *  BIRTHDAY GIFT WEBSITE — PERSONALIZATION CONFIG
 * ============================================================================
 *  Update all placeholders below before deploying to Render!
 *
 *  AUDIO FILES:
 *  Place your MP3 files in the `/public` folder so they are served at root:
 *   - public/voice-intro.mp3   (Stage 2 voice note)
 *   - public/song.mp3          (Stage 3 & 4 birthday song)
 *
 *  PHOTO FILES:
 *  To use your own photos, place `photo1.jpg` through `photo6.jpg` inside
 *  `/public/photos/` (or `/public/`) and update the `src` paths in `MEMORIES`
 *  below to `'/photo1.jpg'`, `'/photo2.jpg'`, etc.
 * ============================================================================
 */

export interface LyricLine {
  /** Timestamp in seconds when this lyric line becomes active */
  time: number;
  /** Lyric line in English or Tanglish */
  text: string;
  /** Optional Tamil translation / subtitle */
  tamil?: string;
}

export interface MemoryPhoto {
  id: number;
  /** Photo URL path */
  src: string;
  caption: string;
  location: string;
  /** Optional object-position and zoom crop classes to frame screenshots cleanly */
  imageClassName?: string;
}

export interface EnvelopeNote {
  id: number;
  prompt: string;
  greeting: string;
  body: string;
  closing: string;
}

export const BIRTHDAY_CONFIG = {
  // --------------------------------------------------------------------------
  // STAGE 1: SECRET BEST-FRIEND LOCK SCREEN
  // --------------------------------------------------------------------------
  // [INSERT INSIDE JOKE OR SPECIAL DATE]: Customize the secret question,
  // accepted passcodes (case-insensitive), and gentle hint below.
  lockScreen: {
    heading: 'Only for my favorite person',
    tamilQuote: 'நட்புக்கு தூரம் ஒரு தடையே இல்லை',
    question: 'Who is your favourite writer?',
    acceptedAnswers: ['leena manimegalai', 'leena manimekalai', 'leena'],
    hint: 'Two words — bold Tamil poet & writer (starts with "Leena...")',
  },

  // --------------------------------------------------------------------------
  // STAGE 2: CHENNAI TO SWITZERLAND FLIGHT ARC & SMALL DEDICATION
  // --------------------------------------------------------------------------
  flightAndVoice: {
    caption:
      '7,500+ km apart, still the person I look up to and count on every single day.',
    dedicationLabel: 'Small Dedication',
    dedicationTitle: 'For the Self-Made Girl Whom We All Admire',
    dedicationMessage:
      'Across every mile between Chennai and Switzerland, watching how fearlessly you have built your own path with quiet grace, warmth, and strength is truly inspiring. This little starry corner is our dedication from all of us to this self-made woman who turns every challenge into art.',
  },

  // --------------------------------------------------------------------------
  // STAGE 3: INTERACTIVE BIRTHDAY CAKE
  // --------------------------------------------------------------------------
  cake: {
    prompt: 'Make your wish and blow into your mic (or tap the candles)!',
    wishGreetingTamil: 'இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்! 🎉',
    wishSubtext: 'May this year bring you calm Swiss mornings, warm laughter, and everything your heart hopes for.',
  },

  // --------------------------------------------------------------------------
  // STAGE 4: SYNCED CUSTOM SONG LYRICS & MEMORY SLIDESHOW
  // --------------------------------------------------------------------------
  // Embedded custom birthday song (trimmed cleanly so instrumental intro is 10s):
  songAudioSrc: '/assets/aistudio/Pavithra_Baskaran_join_10s_intro.mp3',
  songTitle: 'பவித்ரா பாஸ்கரன் (Pavithra Baskaran)',
  songArtist: 'For Pavi · Chennai to Switzerland',

  // [TIME-SYNCED LYRICS FOR Pavithra_Baskaran_join_10s_intro.mp3]
  // `time` is in seconds from the start of the song (vocals start at 0:10).
  lyrics: [
    {
      time: 0,
      text: '♪ Starry Night Instrumental Intro ♪',
      tamil: 'இசைத் தொடக்கம் · Piano, Strings & Flute (10s)',
    },
    {
      time: 10,
      text: 'ஈழத்து மண்ணில் பூத்த மலரே பவி...',
      tamil: 'Blossom born of Eelam soil, Pavi...',
    },
    {
      time: 15,
      text: 'புன்னகை சிந்திய நந்தவனமே...',
      tamil: 'Garden glowing with your gentle smile...',
    },
    {
      time: 21,
      text: 'பதினெட்டு வயதில் புயல் அடித்ததே,',
      tamil: 'At eighteen, sudden storms struck your path,',
    },
    {
      time: 25,
      text: 'தனிமைப் பாதையில் உன்னைத் தள்ளியதே...',
      tamil: 'Pushing you onto that lonely road...',
    },
    {
      time: 31,
      text: 'விடியல் தேடி சுவிஸ் மண் வந்தாய்,',
      tamil: 'Seeking your new dawn, you arrived on Swiss soil,',
    },
    {
      time: 37,
      text: 'கண்ணீரை எல்லாம் உறைபனியாய் மாற்றினாய்!',
      tamil: 'And turned every tear into quiet strength amid the snow!',
    },
    {
      time: 42,
      text: '♪ Orchestra Interlude ♪',
      tamil: 'இசை இடைவேளை',
    },
    {
      time: 65,
      text: 'சொந்தங்கள் பிரிந்து, நல்வாழ்க்கை தொலைந்து,',
      tamil: 'Parted from loved ones, peaceful life lost,',
    },
    {
      time: 70,
      text: 'அந்நிய தேசத்தில் அனலாய் நீ நின்றாய்...',
      tamil: 'In that foreign land, you stood unwavering like flame...',
    },
    {
      time: 76,
      text: 'வலிகள் ஆயிரம் உன்னைச் சூழ்ந்த போதும்,',
      tamil: 'Even when thousand pains surrounded you,',
    },
    {
      time: 81,
      text: 'வீழ்ந்து விடவில்லை நீ ஒரு போதும்!',
      tamil: 'You never once gave up or fell!',
    },
    {
      time: 86,
      text: 'விழுந்த இடமெல்லாம் விதையாய் முளைத்தாய்,',
      tamil: 'Everywhere you fell, you sprouted like fresh seeds,',
    },
    {
      time: 92,
      text: 'புயலை எதிர்த்து நீ சிறகுகள் விரித்தாய் — பவி!',
      tamil: 'Facing the storm, you spread your wings — Pavi!',
    },
    {
      time: 102,
      text: 'போராட்டம் என்பது உன் கதையின் பகுதி,',
      tamil: 'Struggle was merely one chapter of your story,',
    },
    {
      time: 107,
      text: 'செதுக்குவது தானே உன் கைகளின் தகுதி!',
      tamil: 'Carving destiny is the gift of your own hands!',
    },
    {
      time: 112,
      text: 'சுமைகள் உன்னை சுத்தமாக்கும் பெரும் நெருப்பு,',
      tamil: 'Burdens became the fire that refined your spirit,',
    },
    {
      time: 115,
      text: 'சாம்பலில் எழுந்தாய் அது உனது சிறப்பு.',
      tamil: 'You rose from the ashes — that is your greatness.',
    },
    {
      time: 118,
      text: 'உன்னை நீயே செதுக்கிய சிற்பம் பவி,',
      tamil: 'Sculpture carved by your own hands, Pavi,',
    },
    {
      time: 121,
      text: 'உன் வாழ்க்கை இன்று ஒரு காவிய அற்புதம்!',
      tamil: 'Today, your life is an epic wonder!',
    },
    {
      time: 128,
      text: 'பனி படர்ந்த தேசத்தில் உன் பாதங்கள் நடந்ததே,',
      tamil: 'Across snow-covered lands your footsteps walked,',
    },
    {
      time: 134,
      text: 'தனிமையின் இருளுக்குள் இதயம் உறைந்ததே...',
      tamil: 'Inside the dark of solitude, your heart grew cold...',
    },
    {
      time: 139,
      text: 'மொழிகள் தெரியாமல் விழிகள் திகைத்தாலும்,',
      tamil: 'Though new tongues left your eyes bewildered,',
    },
    {
      time: 143,
      text: 'விளிம்பில் நின்ற பவி மண்டியிடவில்லை எந்நாளும்!',
      tamil: 'Standing on the edge, Pavi never bowed down, not on any day!',
    },
    {
      time: 149,
      text: 'நெருப்பாய் நீ உன் நெஞ்சுக்குள் வளர்த்தாய்,',
      tamil: 'You kept steady fire burning inside your heart,',
    },
    {
      time: 154,
      text: 'பனிக்கட்டி பாறையிலும் பாசறை அமைத்தாய்!',
      tamil: 'Even on frozen rock, you built your fortress!',
    },
    {
      time: 160,
      text: 'துயரங்கள் தந்தது உளி தந்த காயங்கள்,',
      tamil: 'Sorrows were only the chisel marks upon stone,',
    },
    {
      time: 163,
      text: 'சிதைந்திட காரணமல்ல அது உன் தீரங்கள்!',
      tamil: 'Not reasons to break — they were proof of your courage!',
    },
    {
      time: 166,
      text: 'உடைந்த துண்டுகளை ஒன்றாய் நீ சேர்த்தாய்,',
      tamil: 'You gathered every broken piece back together,',
    },
    {
      time: 169,
      text: 'உனக்கான உலகத்தை நீயே தான் வார்த்தாய்!',
      tamil: 'And shaped your whole new world of your own!',
    },
    {
      time: 172,
      text: 'வலிகளின் உச்சமே உந்தன் கலையானது,',
      tamil: 'The depths of pain transformed into your art,',
    },
    {
      time: 176,
      text: 'இன்று பவியின் சரித்திரம் பெண்ணினத்தின் விடியலானது!',
      tamil: 'Today, Pavi’s history shines as bright dawn for women everywhere!',
    },
    {
      time: 183,
      text: '♪ Guitar & Flute Bridge ♪',
      tamil: 'இசைப் பாலம்',
    },
    {
      time: 214,
      text: 'உன் எழுத்துக்களில் உயிர் இருக்கு, வார்த்தைகளில் காவியம் இருக்கு,',
      tamil: 'Your writings carry life; your words hold epics,',
    },
    {
      time: 219,
      text: 'உன் அழகிய சிந்தனைகள் இதயங்களை உருக்கு...',
      tamil: 'Your thoughtful reflections melt every heart...',
    },
    {
      time: 224,
      text: 'ஒரு அற்புத எழுத்தாளர் நீ என வியக்கிறேன்,',
      tamil: 'I marvel at how truly remarkable our writer is,',
    },
    {
      time: 229,
      text: 'உன் திறமையை உலகமே அறிய வேண்டும் என வாழ்த்துகிறேன்!',
      tamil: 'I wish for the entire world to know your brilliance!',
    },
    {
      time: 234,
      text: 'பேனா பிடித்த உன் விரல்கள் சரித்திரம் படைக்கட்டும்,',
      tamil: 'May your pen-holding fingers create history,',
    },
    {
      time: 240,
      text: 'பவியின் எழுத்துக்கள் இந்த உலகை வென்று ஜொலிக்கட்டும்!',
      tamil: 'May Pavi’s words conquer the world and shine!',
    },
    {
      time: 245,
      text: 'அன்பை காட்டி பலர் ஏமாற்றிய போதும்,',
      tamil: 'Even when people showed false affection and hurt you,',
    },
    {
      time: 251,
      text: 'உடைந்து போகவில்லை உன் இதயம் ஒரு போதும்!',
      tamil: 'Your kind heart never broke!',
    },
    {
      time: 255,
      text: 'துரோகத்தின் காயங்களை படிக்கட்டாய் மாற்றி,',
      tamil: 'Turning wounds of betrayal into stepping stones,',
    },
    {
      time: 261,
      text: 'உன் சுய உழைப்பாலே உன் வாழ்வை உயர்த்தி...',
      tamil: 'Lifting your own life through pure hard work...',
    },
    {
      time: 266,
      text: 'கசந்த நினைவுகளை காற்றோடு கரைத்தாய்,',
      tamil: 'You let bitter memories dissolve into the wind,',
    },
    {
      time: 272,
      text: 'உனக்கான சிகரத்தை நீயே தான் வரைந்தாய் — பவி!',
      tamil: 'And sketched your own mountain peak — Pavi!',
    },
    {
      time: 283,
      text: 'உன்னுள் இருக்கும் குழந்தை மனதை என்றும் விட்டு விடாதே,',
      tamil: 'Never let go of that pure, childlike heart within you,',
    },
    {
      time: 288,
      text: 'கள்ளம் கபடம் இல்லாமல் சிரிக்கும் உன் இயல்பை மாற்றாதே!',
      tamil: 'Never change your guileless, genuine smile!',
    },
    {
      time: 293,
      text: 'பிறர் வலியை உணரும் அன்புதான் உன் வாழ்வின் அழகிய பாதை,',
      tamil: 'Empathy for others’ pain is the beauty of your path,',
    },
    {
      time: 298,
      text: 'நல்ல மனம் கொண்ட உனக்கு என்றும் நல்லதே நடக்கும் என்பது உண்மை!',
      tamil: 'For hearts as good as yours, good things will always follow!',
    },
    {
      time: 304,
      text: 'கண்ணான கண்ணே பவி கலங்காதடி,',
      tamil: 'Dearest Pavi, never let your eyes fill with sorrow,',
    },
    {
      time: 309,
      text: 'உன் கண்ணீரை துடைக்க நாங்கள் இருக்கிறோமடி!',
      tamil: 'We are always right here to wipe away every tear!',
    },
    {
      time: 314,
      text: 'தூய அன்பிற்கும் எல்லா மகிழ்ச்சிக்கும் நீயே சொந்தக்காரி,',
      tamil: 'Pure love and every joy belong to you,',
    },
    {
      time: 320,
      text: 'உலகின் சிறந்தவை அனைத்திற்கும் நீயே தகுதியானவள்!',
      tamil: 'You deserve every single best thing in this world!',
    },
    {
      time: 326,
      text: 'தனியாக இல்லை நீ, உனக்காக பல அன்பு உள்ளங்கள் உண்டு,',
      tamil: 'You are never alone — so many loving hearts stand with you,',
    },
    {
      time: 331,
      text: 'இனி உன் வாழ்வில் என்றும் சந்தோஷம் நிறையட்டும் இன்று...',
      tamil: 'Wishing your life overflows with happiness starting today...',
    },
    {
      time: 337,
      text: 'கட்டுகளை உடைத்து, விண்ணைத் தொட சிறகடித்துப் பற பவி!',
      tamil: 'Break every bond and soar to touch the sky, Pavi!',
    },
    {
      time: 341,
      text: 'உன் கனவுகள் எல்லாம் நிஜமாக வானத்தில் உயரப் பற!',
      tamil: 'Fly high across the heavens till every dream comes true!',
    },
    {
      time: 347,
      text: 'அன்று தனியாய் நின்ற பவி என்னும் பெண்மை,',
      tamil: 'The woman named Pavi who once stood all alone,',
    },
    {
      time: 353,
      text: 'இன்று வென்று காட்டியது உனது உண்மை!',
      tamil: 'Today, your truth stands victorious!',
    },
    {
      time: 358,
      text: 'ஈழத்து நதி இன்று உலகை கடக்கிறது,',
      tamil: 'The river of Eelam flows across the world today,',
    },
    {
      time: 363,
      text: 'சுவிஸ் நாட்டின் பனியில் நெருப்பாய் ஜொலிக்கிறது!',
      tamil: 'Blazing like warm fire amidst the Swiss snow!',
    },
    {
      time: 368,
      text: 'நீ வெறும் பெண்ணல்ல, சகாப்தத்தின் சிற்பம் பவி,',
      tamil: 'You are more than ordinary — you are our monument of an era, Pavi,',
    },
    {
      time: 374,
      text: 'உன் வெற்றிக் கதை இந்த மண்ணுக்கு அற்புதம்!',
      tamil: 'Your story of triumph is pure wonder to this earth!',
    },
    {
      time: 381,
      text: '♪ Peaceful Piano & Flute Finale ♪',
      tamil: 'நிறைவு இசை',
    },
  ] as LyricLine[],

  // Real memories ordered along the song's narrative chapters so images flow with the music
  memories: [
    {
      id: 1,
      src: '/assets/aistudio/Screenshot_20261007-061628_WhatsApp_03d9b994.png',
      caption: 'ஈழத்து மண்ணில் பூத்த மலரே பவி',
      location: 'Roots & Resilience · Then & Now',
      imageClassName: 'object-cover object-[50%_50%] scale-[1.38]',
    },
    {
      id: 2,
      src: '/assets/aistudio/Screenshot_20260630-160031_WhatsApp_dcc56ba6.png',
      caption: 'Eighteen, fearless, and full of light',
      location: 'Throwback · My 18',
      imageClassName: 'object-cover object-[50%_50%] scale-[1.88]',
    },
    {
      id: 3,
      src: '/assets/aistudio/Screenshot_20260916-182758_Instagram_d470a16f.png',
      caption: 'Namma Chennai warmth in yellow',
      location: 'Traditional Grace',
      imageClassName: 'object-cover object-[50%_46%] scale-[1.16]',
    },
    {
      id: 4,
      src: '/assets/reel_frames/frame_07.jpg',
      caption: 'Timeless grace in silk & gold',
      location: 'Festive Radiance',
      imageClassName: 'object-cover object-[50%_26%]',
    },
    {
      id: 5,
      src: '/assets/reel_frames/frame_02.jpg',
      caption: 'Quiet journeys & steady footsteps',
      location: 'On Your Own Terms',
      imageClassName: 'object-cover object-[50%_18%]',
    },
    {
      id: 6,
      src: '/assets/aistudio/Screenshot_20260929-184108_WhatsApp_239b5386.png',
      caption: 'Better Science, Brighter Future',
      location: 'Research & Grit · Switzerland',
      imageClassName: 'object-cover object-[50%_47%] scale-[1.12]',
    },
    {
      id: 7,
      src: '/assets/aistudio/Screenshot_20261007-165952_Instagram_12fc7252.png',
      caption: 'Carving your own brilliant path',
      location: 'In the Lab · Switzerland',
      imageClassName: 'object-cover object-[50%_49%] scale-[1.88]',
    },
    {
      id: 8,
      src: '/assets/reel_frames/frame_21.jpg',
      caption: 'Finding smiles even on busy lab days',
      location: 'Swiss Lab Life',
      imageClassName: 'object-cover object-[50%_26%]',
    },
    {
      id: 9,
      src: '/assets/aistudio/Screenshot_20261018-175558_WhatsApp_9d1a809b.png',
      caption: 'Still the person I look up to every day',
      location: 'Unshaken & Bold',
      imageClassName: 'object-cover object-[50%_48%] scale-[1.10]',
    },
    {
      id: 10,
      src: '/assets/reel_frames/frame_03.jpg',
      caption: 'Composed strength in every pause',
      location: 'Thoughtful Soul',
      imageClassName: 'object-cover object-[50%_18%]',
    },
    {
      id: 11,
      src: '/assets/aistudio/Screenshot_20260830-004132_Instagram_adc68270.png',
      caption: 'Always cheering for you',
      location: 'Zürich, Switzerland',
      imageClassName: 'object-cover object-[50%_68%] scale-[1.68]',
    },
    {
      id: 12,
      src: '/assets/aistudio/Screenshot_20260620-172447_Instagram_d008f16b.png',
      caption: 'Standing tall for what matters',
      location: 'Zürich Streets',
      imageClassName: 'object-cover object-[50%_48%] scale-[1.18]',
    },
    {
      id: 13,
      src: '/assets/aistudio/Screenshot_20260627-172319_WhatsApp_36cb72d0.png',
      caption: 'Stronger every single season',
      location: 'B2Run · Summer Spirit',
      imageClassName: 'object-cover object-[50%_46%] scale-[1.15]',
    },
    {
      id: 14,
      src: '/assets/aistudio/Screenshot_20261118-091806_WhatsApp_ecd2cf44.png',
      caption: 'Late nights, discipline & quiet hustle',
      location: 'Focus Mode · Desk Chronicles',
      imageClassName: 'object-cover object-[50%_50%] scale-[1.78]',
    },
    {
      id: 15,
      src: '/assets/reel_frames/frame_05.jpg',
      caption: 'Warmth beside lantern light',
      location: 'Swiss Evening Glow',
      imageClassName: 'object-cover object-[50%_15%]',
    },
    {
      id: 16,
      src: '/assets/aistudio/Screenshot_20261029-123545_Instagram_2257604b.png',
      caption: 'Poise, intellect, and quiet strength',
      location: 'Writer',
      imageClassName: 'object-cover object-[50%_36%] scale-[1.14]',
    },
    {
      id: 17,
      src: '/assets/reel_frames/frame_06.jpg',
      caption: 'பேனா பிடித்த உன் விரல்கள் சரித்திரம் படைக்கட்டும்',
      location: 'Writer & Scholar · Switzerland',
      imageClassName: 'object-cover object-[50%_30%]',
    },
    {
      id: 18,
      src: '/assets/reel_frames/frame_16.jpg',
      caption: 'Lost in pages & endless worlds',
      location: 'Quiet Reading Hours',
      imageClassName: 'object-cover object-[50%_22%]',
    },
    {
      id: 19,
      src: '/assets/aistudio/Screenshot_20261112-212440_Instagram_91647dc9.png',
      caption: 'Storyteller eyes & warm thoughts',
      location: 'Everyday Magic',
      imageClassName: 'object-cover object-[50%_47%] scale-[1.24]',
    },
    {
      id: 20,
      src: '/assets/reel_frames/frame_18.jpg',
      caption: 'Capturing beauty through your own lens',
      location: 'Storyteller Behind the Camera',
      imageClassName: 'object-cover object-[50%_20%]',
    },
    {
      id: 21,
      src: '/assets/aistudio/Screenshot_20260924-160529_Instagram_7d6d5fc0.png',
      caption: 'Effortlessly composed, always yourself',
      location: 'Cozy Evenings',
      imageClassName: 'object-cover object-[50%_44%] scale-[1.38]',
    },
    {
      id: 22,
      src: '/assets/aistudio/Screenshot_20261115-090811_Instagram_c3b7ab7b.png',
      caption: 'Kindness felt across every mile',
      location: 'Warmth & Grace',
      imageClassName: 'object-cover object-[50%_44%] scale-[1.22]',
    },
    {
      id: 23,
      src: '/assets/reel_frames/frame_04.jpg',
      caption: 'Laughter that warms every room',
      location: 'Cozy Café Moments',
      imageClassName: 'object-cover object-[50%_24%]',
    },
    {
      id: 24,
      src: '/assets/aistudio/Screenshot_20260630-160054_WhatsApp_dd11b1b7.png',
      caption: 'உன்னுள் இருக்கும் குழந்தை மனம்',
      location: 'Purest Joy · Birthday Memories',
      imageClassName: 'object-cover object-[50%_51%] scale-[1.85]',
    },
    {
      id: 25,
      src: '/assets/reel_frames/frame_15.jpg',
      caption: 'Never losing that carefree spark',
      location: 'Pure & Candid Joy',
      imageClassName: 'object-cover object-[50%_28%]',
    },
    {
      id: 26,
      src: '/assets/aistudio/Screenshot_20261111-185245_Instagram_e49486f0.png',
      caption: 'எப்பவும் சிரிச்சிட்டே இரு',
      location: 'Always Smiling · Pavi',
      imageClassName: 'object-cover object-[50%_49%] scale-[1.20]',
    },
    {
      id: 27,
      src: '/assets/aistudio/Screenshot_20260728-060137_WhatsApp_d9f9c738.png',
      caption: 'Same moon over Chennai and Swiss rooftops',
      location: '7,500+ km · One Sky',
      imageClassName: 'object-cover object-center',
    },
    {
      id: 28,
      src: '/assets/aistudio/Screenshot_20261019-094837_WhatsApp_138351da.png',
      caption: 'Night drives & big dreams ahead',
      location: 'Starry Swiss Nights',
      imageClassName: 'object-cover object-[50%_48%] scale-[1.15]',
    },
    {
      id: 29,
      src: '/assets/aistudio/Screenshot_20261120-165642_WhatsApp_013e9e11.png',
      caption: 'Breeze by the water & favourite tunes',
      location: 'Sunlit Shoreline',
      imageClassName: 'object-cover object-[50%_42%] scale-[1.16]',
    },
    {
      id: 30,
      src: '/assets/aistudio/Screenshot_20261115-090737_Instagram_ac68f23b.png',
      caption: 'Moments worth keeping forever',
      location: 'Captured Warmth',
      imageClassName: 'object-cover object-[50%_46%] scale-[1.22]',
    },
    {
      id: 31,
      src: '/assets/reel_frames/frame_17.jpg',
      caption: 'Carrying tradition everywhere you shine',
      location: 'Golden Borders · Your Victory',
      imageClassName: 'object-cover object-[50%_28%] scale-[1.16]',
    },
  ] as MemoryPhoto[],

  // --------------------------------------------------------------------------
  // STAGE 5: 'OPEN WHEN...' ENVELOPES
  // --------------------------------------------------------------------------
  // [EDIT ENVELOPE NOTES HERE]: Customize each heartfelt letter below.
  envelopes: [
    {
      id: 1,
      prompt: 'Open when you miss home',
      greeting: 'Across any distance, you are never alone,',
      body: 'Whenever home feels far away and the distance starts feeling heavy, pause and remind yourself how remarkably strong you are. You have built your whole life on your own courage, and yet you never walk alone—wherever in this world you are, you always have us right behind you, cheering for you, holding you close in thought, and waiting just one call away.',
      closing: 'You carry home inside you—and you always have us.',
    },
    {
      id: 2,
      prompt: 'Open when you feel low',
      greeting: 'Hey, step in front of your mirror for one second,',
      body: 'Look right at the warrior looking back at you. Think of everything you have overcome with grace, grit, and pure heart. Take one deep breath, let your shoulders drop, and just smile—all is well. You are genuinely great, irreplaceable, and far stronger than whatever temporary cloud is passing over today.',
      closing: 'Just smile, warrior—all is well, and we believe in you.',
    },
    {
      id: 3,
      prompt: 'Open when you feel exhausted',
      greeting: 'Pause, chill, and breathe,',
      body: 'You do not have to carry everything at once or rush toward the next milestone today. Put your phone aside for one bit, curl up with something warm, and take real, guilt-free rest. You are doing awesome—truly awesome—even on those quiet days when you simply slow down and recharge.',
      closing: 'Don’t rush. Rest well today—you’ve more than earned it.',
    },
    {
      id: 4,
      prompt: 'Open when you are happy',
      greeting: 'Wow—stay happy just like this!',
      body: 'Hold onto this exact glow and smile as wide as you can! Seeing you genuinely happy is the best sight in the world. After everything you give to the people around you and everything you have worked for, you deserve nothing less than bundles and tons of happiness, laughter, and bright days ahead.',
      closing: 'May this joy multiply and stay with you always!',
    },
    {
      id: 5,
      prompt: 'Open when you forget how far you’ve come',
      greeting: 'Dear Pavithra Baskaran,',
      body: 'Think back to eighteen-year-old you stepping into an unfamiliar world with courage in your pocket and dreams in your heart. Look at the woman standing today—brilliant writer, pillar of quiet grace who turned every hurdle into another stepping stone. Your journey isn’t ordinary; it’s an epic we’re all proud to witness.',
      closing: 'ஒரு பெயரல்ல — வரலாறு (Not just one name — history).',
    },
  ] as EnvelopeNote[],

  // --------------------------------------------------------------------------
  // STAGE 6: HEARTFELT CLOSING NOTE & DIRECT WHATSAPP SEND
  // --------------------------------------------------------------------------
  closingNote: {
    title: 'Hi Pavi,',
    paragraphs: [
      'You are stronger than you know, and I am so deeply inspired by your journey. I am always rooting for your success—I know for sure you will reach great heights, and you will always have Abu right by your side. Kannana kanne kalangatha — nitham nitham, neenga odancha ottavaika, you always have us.',
      'You are such an amazing human, and the most striking part about you is your genuine empathy. Stay the same naughty, chutty girl forever! Soon Writer Madam’s book is going to be in everyone’s hands—and by the way, don’t forget this fan of yours when it is.',
      'I feel genuinely grateful and blessed to actually know you in person. In fact, after so long, I seriously opened up to someone—shared my stories and my rants with you (and not just you, even baby tagging along with us!). I really, really enjoyed our calls; they were something that made me forget my daily routine and pressure and just be myself. Thank you for bringing me back to myself.',
      'Destiny has so many beautiful surprises waiting for your pure heart—don’t worry at all. Eppovume sirichitte irunga, pathukalam! And definitely, I am so, so, so proud of you. Thank you for inspiring me—stay awesome, healthy, and happy, with everything you wish for.',
    ],
    tamilClosing: 'என்றும் அன்புடன், அபூ',
  },

  // [EDIT YOUR WHATSAPP NUMBER HERE]:
  // Include country code 91 + 10-digit number WITHOUT '+' or spaces.
  // Example: '919876543210'
  whatsappNumber: '919600096784',
};
