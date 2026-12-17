export const landingCopy = {
  wordmark: ["Vision", "Made"],
  hero: {
    title: "Vision Made",
    line: "Suits, tracksuits, caps and more, for people who see it first.",
    photos: {
      label: "Photos",
      pause: "Pause the photos",
      play: "Play the photos",
      show: {
        friends: "Show photo 1 of 3",
        outdoor: "Show photo 2 of 3",
        laughing: "Show photo 3 of 3",
      },
      alts: {
        friends:
          "Four friends in bright hoodies, T-shirts and a beanie with the Vision Made logo, leaning in together under a blue sky",
        outdoor:
          "Three men in beanies, zip hoodies and padded jackets, standing together under an open sky",
        laughing:
          "A man in a plaid jacket and two women in warm knitted jumpers, laughing together in evening sun",
      },
    },
    shop: "Shop now",
  },
  manifesto: {
    before: "We cut",
    afterFirst: "clothes for people who walk into a room and get noticed. Suits for the big day,",
    afterSecond: "tracksuits for every day, and pieces made to be worn hard and washed often.",
  },
  lookbook: {
    heading: "The lookbook",
    intro: "Collection 01, worn the way it was made to be worn.",
    sofaAlt: "Model in a white set, sitting on a black leather sofa",
    shop: "Shop now",
    photoLabel: (name: string, detail: string) => `${name}, ${detail}`,
  },
  feature: {
    title: "Cut sharp",
    titleLeft: "Cut",
    titleRight: "Sharp",
    alt: "Model in a black suit, one hand raised to his head, against a pale studio wall",
    body: "A soft shoulder, a clean line and a fit that holds all night. Made for weddings, church and every big night out.",
    link: "Shop suits",
  },
  drop: {
    gate: "Drop",
    heading: "Shop the collection",
    headingTop: "Shop the",
    headingBottom: "collection",
    link: "See every piece",
    lines: {
      casual: "Easy shirts, tees and denim for every day",
      suits: "Tailored for weddings, church and big nights out",
      tracksuits: "Soft sets made to be lived in",
      sportswear: "Light layers for training days",
      caps: "The quickest way to finish a look",
      beanies: "Warm knits for cold mornings",
    },
    alts: {
      casual: "Model in a linen shirt against a teal backdrop",
      suits: "Model in a sky blue suit holding a flower",
      tracksuits: "Model in a grey lounge set in a studio with a blue curtain",
      sportswear: "Model in a teal cycling set, looking down and smiling",
      caps: "Model in a white and black trucker cap, one hand on his chin",
      beanies: "Model in an orange beanie and a white tee",
    },
  },
  ribbons: {
    name: "Vision Made",
    warning: "Do not blend in",
    readable: "Vision Made. Do not blend in.",
  },
  arrivals: {
    heading: "Selected pieces",
    viewAll: "See every piece",
  },
} as const;
