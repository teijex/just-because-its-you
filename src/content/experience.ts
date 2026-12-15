export type PleaOption = {
  label: string;
  reaction: string;
  stamp: string;
};

export type Charge = {
  id: string;
  text: string;
  options: PleaOption[];
};

export type QuizAnswer = { label: string; reaction: string };
export type QuizQuestion = { id: string; question: string; answers: QuizAnswer[] };

export const experience = {
  recipient: "Jessy",
  nickname: "Baby",
  title: "JUST BECAUSE IT'S YOU",
  tagline: "A little something for Jessy.",

  // Audio is optional. Put a file in public/audio/ and set the path,
  // for example "/audio/music.mp3". Leave empty ("") for no music.
  audioPath: "",

  // Photos are optional. Add files to public/images/ and list them here.
  photos: [] as { src: string; alt: string; orientation: "portrait" | "landscape" }[],

  chapters: [
    { id: 1, label: "The Entrance" },
    { id: 2, label: "Appreciation" },
    { id: 3, label: "The Investigation" },
    { id: 4, label: "Your Turn" },
    { id: 5, label: "A Little Note" },
    { id: 6, label: "The Final Surprise" },
  ],

  welcome: {
    intro: "Hey, Jessy. Before you continue, I have something for you.",
    button: "OPEN YOUR LITTLE SURPRISE ♡",
  },

  appreciation: {
    heading: "Things I probably don't say enough.",
    hint: "Tap a card.",
    messages: [
      "You have this interesting way of making ordinary conversations memorable.",
      "I don't think you realise how easily you can make someone smile.",
      "There's something about your personality that's difficult not to appreciate.",
      "And yes, even when you're being troublesome.",
      "You deserve little moments that remind you how lovely you are.",
    ],
  },

  investigation: {
    heading: "An Official Investigation Into Jessy.",
    department: "The Rage Bait Department",
    opening:
      "Dear Jessy,\n\nFollowing several suspicious incidents involving unnecessary provocation, we have decided to open an official investigation into your activities.",
    openButton: "OPEN THE CASE FILE",
    pleaPrompt: "How do you plead?",
    charges: [
      {
        id: "001",
        text: "Disturbing someone's peace without reasonable justification.",
        options: [
          {
            label: "I'm innocent! 😇",
            reaction:
              "Interesting. The suspect has denied all allegations. Investigation continues.",
            stamp: "DISPUTED",
          },
          {
            label: "You cannot prove anything.",
            reaction:
              "Objection! The suspect is clearly avoiding accountability.",
            stamp: "OBJECTION",
          },
          {
            label: "And I'll do it again. 😂",
            reaction:
              "CONFESSION RECORDED. At least we appreciate the honesty.",
            stamp: "CONFESSED",
          },
        ],
      },
      {
        id: "002",
        text: "Starting unnecessary arguments and acting innocent afterwards.",
        options: [
          {
            label: "I'm innocent! 😇",
            reaction:
              "The suspect is using the word 'innocent' very confidently. The court remains suspicious.",
            stamp: "SUSPICIOUS",
          },
          {
            label: "You cannot prove anything.",
            reaction:
              "Evidence has been submitted: one (1) extremely smug face. Case strengthened.",
            stamp: "EVIDENCE",
          },
          {
            label: "And I'll do it again. 😂",
            reaction:
              "The suspect has announced future crimes in open court. Noted, with mild concern.",
            stamp: "NOTED",
          },
        ],
      },
      {
        id: "003",
        text: "Being sweet one minute and becoming a professional troublemaker the next.",
        options: [
          {
            label: "I'm innocent! 😇",
            reaction:
              "Witnesses report a sweet smile followed by chaos. The innocence claim is wobbling.",
            stamp: "WOBBLY",
          },
          {
            label: "You cannot prove anything.",
            reaction:
              "The court has reviewed the footage of your halo. It appears to be a prop.",
            stamp: "HALO: FAKE",
          },
          {
            label: "And I'll do it again. 😂",
            reaction:
              "Professional status confirmed. A certificate is being drafted.",
            stamp: "CERTIFIED",
          },
        ],
      },
      {
        id: "004",
        text: "Causing someone to smile while pretending you did absolutely nothing.",
        options: [
          {
            label: "I'm innocent! 😇",
            reaction:
              "Nothing? The smiling witness would like a word.",
            stamp: "OVERRULED",
          },
          {
            label: "You cannot prove anything.",
            reaction:
              "The witness is smiling at their phone right now. Case practically closed.",
            stamp: "CAUGHT",
          },
          {
            label: "And I'll do it again. 😂",
            reaction:
              "Please do. The court will allow this one.",
            stamp: "APPROVED",
          },
        ],
      },
    ] as Charge[],
    summaryHeading: "Final Investigation Summary",
    summaryIntro: "After careful review of all your answers, the court has reached a decision.",
    verdict: "GUILTY OF BEING TOO ADORABLE.",
    sentence: "Sentence: Continue being yourself. No appeals allowed.",
  },

  questions: {
    heading: "A little game between us.",
    hint: "There are no right answers. Promise.",
    items: [
      {
        id: "q1",
        question: "Be honest, Jessy. Do you enjoy disturbing my peace?",
        answers: [
          {
            label: "Maybe a little.",
            reaction: "A little? The evidence says otherwise, but I'll accept the honesty.",
          },
          {
            label: "I have no idea what you're talking about.",
            reaction: "Of course you don't. Very convincing. Moving on. 😌",
          },
        ],
      },
      {
        id: "q2",
        question: "If I stopped replying to your rage bait, what would happen?",
        answers: [
          {
            label: "I'd find another way. 😂",
            reaction: "I would expect nothing less. Terrifying, but expected.",
          },
          {
            label: "I'd behave myself.",
            reaction: "Sure you would. I'll believe it when I see it. 😂",
          },
          {
            label: "Who said you could stop replying?",
            reaction: "Fair point. I'm clearly not allowed to. Noted.",
          },
        ],
      },
      {
        id: "q3",
        question: "What's your favourite thing about our conversations?",
        answers: [
          {
            label: "The laughs.",
            reaction: "Good answer. The laughs are definitely a highlight.",
          },
          {
            label: "The teasing.",
            reaction: "Of course. Professional troublemaker, as established.",
          },
          {
            label: "Everything, actually.",
            reaction: "Okay, that was unexpectedly sweet. I'm choosing to be flattered.",
          },
        ],
      },
    ] as QuizQuestion[],
    completeHeading: "Game complete.",
    completeText:
      "Your answers have been recorded, analysed and filed under 'Delightfully Suspicious'.",
  },

  letter: {
    heading: "Something I wanted you to know.",
    hint: "Tap the envelope.",
    paragraphs: [
      "Hey Baby,",
      "I don't really need a special occasion to make something nice for you. Sometimes, someone just deserves a little extra thought.",
      "You're genuinely interesting, and I enjoy the little moments, the conversations, the laughter and even your occasional attempts to test my patience. 😂",
      "I hope this little corner of the internet puts a smile on your face.",
      "Keep being you, Jessy. You're lovely, and I hope you never forget that.",
    ],
    closing: "With a little extra thought,",
    signature: "Someone who enjoys having you around. ❤️",
  },

  finale: {
    heading: "One last thing...",
    intro: "Well, Baby, you've officially completed your little experience.",
    teaser: "But I have one question...",
    question: "Did I make you smile?",
    yesLabel: "YES, YOU DID! ❤️",
    maybeLabel: "MAYBE... 😂",
    yesReply:
      "Mission accomplished. I'll be smiling too, knowing I made you smile.",
    maybeReply:
      "Maybe?! After all this effort? Jessy, we need another investigation. 😭",
    finalLine: "Just because it's you.",
    restart: "START AGAIN",
    revisit: "REVISIT A CHAPTER",
  },

  secrets: [
    "Psst... you're doing great.",
    "Yes, this was made for you.",
    "Caught you smiling? 😂",
    "One more reason you're appreciated.",
  ],
};

export type Experience = typeof experience;
