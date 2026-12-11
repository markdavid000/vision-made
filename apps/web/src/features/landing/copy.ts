const pad = (value: number) => String(value).padStart(2, "0");

export const landingCopy = {
  wordmark: ["Vision", "Made"],
  season: "Collection 01",
  line: "Clothes for people who",
  lineAccent: "see it first.",
  shopLink: "Shop the collection",
  number: (value: number) => pad(value),
  campaign: {
    heading: "The first campaign",
    label: "Campaign 01 · Shot in the studio",
    caption: "Cut sharp. Worn loud. Made for the room you walk into.",
    alt: "Model in an oxblood suit standing in a dark studio",
  },
  stories: {
    heading: "The collection",
    suits: {
      title: "Tailored",
      accent: "for the big day.",
      body: "Suits with a soft shoulder and a sharp line, for weddings, church and every big night out.",
      link: "Shop suits",
      alt: "Smiling model in a tan three piece suit and red tie",
    },
    tracksuits: {
      title: "Tracksuits",
      accent: "priced by the piece.",
      body: "Buy the top, the trousers or both. Every piece has its own fixed price, written under it.",
      link: "Shop tracksuits",
      alt: "Model in a pink tracksuit on a pink backdrop",
    },
    casual: {
      title: "Casual",
      accent: "for every day.",
      body: "Shirts, tees and jackets made to be worn often and washed often.",
      link: "Shop casual",
      alt: "Model in a black shirt and trousers casting a long shadow",
    },
  },
  lookbook: {
    heading: "Lookbook",
    intro: "Five looks from the first collection.",
    counter: (index: number, total: number) => `${pad(index)} / ${pad(total)}`,
    looks: [
      { name: "Black suit, worn open", alt: "Model in a black suit under hard studio light" },
      { name: "Denim on denim", alt: "Model in a denim jacket and wide jeans on the studio floor" },
      { name: "Grey lounge set", alt: "Model in a grey lounge set in front of a blue curtain" },
      { name: "Sky blue suit", alt: "Model in a sky blue suit holding a lily" },
      { name: "White on black", alt: "Model in a white set on a black leather sofa" },
    ],
  },
  split: {
    heading: "Two ways to wear it",
    casual: {
      title: "Off duty",
      link: "Shop casual",
      alt: "Model in a stone linen shirt on a deep teal backdrop",
    },
    sportswear: {
      title: "On the move",
      link: "Shop sportswear",
      alt: "Runner on a track at sunrise",
    },
  },
} as const;
