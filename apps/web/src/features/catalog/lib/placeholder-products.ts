import { naira } from "@/lib/money";
import type { Product, SizeStock } from "../types";

const photo = (file: string, alt: string) => ({ src: `/placeholders/${file}.jpg`, alt });

const sizes = (all: readonly string[], soldOut: readonly string[] = []): SizeStock[] =>
  all.map((size) => ({ size, inStock: !soldOut.includes(size) }));

const CLOTHING = ["S", "M", "L", "XL", "XXL"] as const;
const ONE_SIZE = ["One size"] as const;

const BLACK_TRACKSUIT = photo(
  "tracksuit-black-studio",
  "Model in a black tracksuit on a paper backdrop"
);
const GREY_TRACKSUIT = photo(
  "tracksuit-grey-studio",
  "Model in a grey tracksuit in front of a blue curtain"
);
const PINK_TRACKSUIT = photo(
  "tracksuit-pink-studio",
  "Model in a pink tracksuit on a pink backdrop"
);

export const placeholderProducts: readonly Product[] = [
  {
    slug: "black-tracksuit-top",
    code: "VM-001",
    name: "Black tracksuit top",
    kind: "tracksuit-top",
    price: naira(45_000),
    description:
      "Heavy brushed fleece, a full zip and a stand collar. Cut to sit just below the hip.",
    sizes: sizes(CLOTHING, ["XXL"]),
    images: [BLACK_TRACKSUIT],
  },
  {
    slug: "black-tracksuit-trousers",
    code: "VM-002",
    name: "Black tracksuit trousers",
    kind: "tracksuit-trousers",
    price: naira(38_000),
    description: "Matching brushed fleece with a drawstring waist and a straight, relaxed leg.",
    sizes: sizes(CLOTHING),
    images: [BLACK_TRACKSUIT],
  },
  {
    slug: "grey-tracksuit-top",
    code: "VM-003",
    name: "Grey tracksuit top",
    kind: "tracksuit-top",
    price: naira(42_000),
    description:
      "Marled grey hoodie in soft loopback cotton, with a deep hood and a kangaroo pocket.",
    sizes: sizes(CLOTHING),
    images: [GREY_TRACKSUIT],
  },
  {
    slug: "grey-tracksuit-trousers",
    code: "VM-004",
    name: "Grey tracksuit trousers",
    kind: "tracksuit-trousers",
    price: naira(35_000),
    description: "Wide leg joggers in the same marled cotton, with a long drawstring.",
    sizes: sizes(CLOTHING, ["S"]),
    images: [GREY_TRACKSUIT],
  },
  {
    slug: "pink-tracksuit-top",
    code: "VM-005",
    name: "Pink tracksuit top",
    kind: "tracksuit-top",
    price: naira(42_000),
    description: "Cropped zip jacket in rose fleece with dropped shoulders.",
    sizes: sizes(CLOTHING),
    images: [PINK_TRACKSUIT],
  },
  {
    slug: "pink-tracksuit-trousers",
    code: "VM-006",
    name: "Pink tracksuit trousers",
    kind: "tracksuit-trousers",
    price: naira(35_000),
    description: "Rose fleece trousers with a soft elastic waist and a full length leg.",
    sizes: sizes(CLOTHING),
    images: [PINK_TRACKSUIT],
  },
  {
    slug: "oxblood-suit",
    code: "VM-010",
    name: "Oxblood suit",
    kind: "suit",
    price: naira(180_000),
    description:
      "Single breasted wool suit in deep oxblood, with a soft shoulder and pleated trousers.",
    sizes: sizes(CLOTHING),
    images: [photo("suit-oxblood-studio", "Model in an oxblood suit on a charcoal backdrop")],
  },
  {
    slug: "tan-three-piece-suit",
    code: "VM-011",
    name: "Tan three piece suit",
    kind: "suit",
    price: naira(210_000),
    description: "Jacket, waistcoat and trousers in warm tan, made for ceremonies and big days.",
    sizes: sizes(CLOTHING),
    images: [photo("suit-tan-studio", "Model in a tan three piece suit and red tie")],
  },
  {
    slug: "pinstripe-suit",
    code: "VM-012",
    name: "Pinstripe suit",
    kind: "suit",
    price: naira(195_000),
    description: "Charcoal pinstripe with a matching waistcoat and a sharp, structured jacket.",
    sizes: sizes(CLOTHING, ["XXL"]),
    images: [
      photo("suit-pinstripe-studio", "Model in a charcoal pinstripe suit seated on a stool"),
    ],
  },
  {
    slug: "black-suit",
    code: "VM-013",
    name: "Black suit",
    kind: "suit",
    price: naira(175_000),
    description:
      "A clean black two piece with a slim lapel. Wear it open, over nothing or everything.",
    sizes: sizes(CLOTHING, ["S"]),
    images: [photo("suit-black-studio", "Model in a black suit under hard studio light")],
  },
  {
    slug: "sky-blue-suit",
    code: "VM-014",
    name: "Sky blue suit",
    kind: "suit",
    price: naira(185_000),
    description: "Light wool suit in sky blue with a notch lapel, for daytime and warm evenings.",
    sizes: sizes(CLOTHING),
    images: [photo("suit-blue-studio", "Model in a sky blue suit holding a lily")],
  },
  {
    slug: "black-tailored-suit",
    code: "VM-015",
    name: "Black tailored suit",
    kind: "suit",
    price: naira(170_000),
    description: "Cropped jacket and high waisted wide trousers, cut for women.",
    sizes: sizes(CLOTHING),
    images: [
      photo("suit-black-womens-studio", "Model in a black cropped suit jacket and wide trousers"),
    ],
  },
  {
    slug: "white-hoodie",
    code: "VM-020",
    name: "White hoodie",
    kind: "casual",
    price: naira(32_000),
    description: "Heavyweight cotton hoodie with metal eyelets and a double layer hood.",
    sizes: sizes(CLOTHING),
    images: [photo("casual-hoodie-white-studio", "Model in a white hoodie and dark sunglasses")],
  },
  {
    slug: "linen-shirt",
    code: "VM-021",
    name: "Linen shirt",
    kind: "casual",
    price: naira(24_000),
    description: "Short sleeve linen shirt in stone, with a camp collar and a straight hem.",
    sizes: sizes(CLOTHING),
    images: [photo("casual-shirt-studio", "Model in a stone linen shirt on a deep teal backdrop")],
  },
  {
    slug: "black-shirt",
    code: "VM-022",
    name: "Black shirt",
    kind: "casual",
    price: naira(26_000),
    description: "Long sleeve black shirt in fluid cotton, worn open or buttoned to the top.",
    sizes: sizes(CLOTHING),
    images: [
      photo("casual-black-studio", "Model in a black shirt and trousers casting a long shadow"),
    ],
  },
  {
    slug: "denim-jacket",
    code: "VM-023",
    name: "Denim jacket",
    kind: "casual",
    price: naira(48_000),
    description:
      "Mid wash denim jacket with a boxy fit. Pairs with the wide leg jeans in the shoot.",
    sizes: sizes(CLOTHING, ["M"]),
    images: [
      photo(
        "casual-denim-studio",
        "Model in a denim jacket and wide jeans lying on the studio floor"
      ),
    ],
  },
  {
    slug: "white-lounge-set",
    code: "VM-024",
    name: "White lounge set",
    kind: "casual",
    price: naira(55_000),
    description: "Henley top and relaxed trousers in off white waffle cotton.",
    sizes: sizes(CLOTHING),
    images: [photo("casual-white-studio", "Model in a white lounge set on a black leather sofa")],
  },
  {
    slug: "canvas-jacket",
    code: "VM-025",
    name: "Canvas jacket",
    kind: "casual",
    price: naira(52_000),
    description: "Off white canvas work jacket with chest pockets, worn over a black roll neck.",
    sizes: sizes(CLOTHING),
    images: [
      photo(
        "casual-monochrome-studio",
        "Model in a canvas jacket and printed trousers, black and white"
      ),
    ],
  },
  {
    slug: "running-set",
    code: "VM-030",
    name: "Running set",
    kind: "sportswear",
    price: naira(38_000),
    description: "Light running top and split shorts in quick drying fabric.",
    sizes: sizes(CLOTHING),
    images: [photo("sportswear-run-sunrise", "Runner on a track at sunrise")],
  },
  {
    slug: "training-vest",
    code: "VM-031",
    name: "Training vest",
    kind: "sportswear",
    price: naira(18_000),
    description: "Black training vest with a deep armhole, for the track and the gym.",
    sizes: sizes(CLOTHING),
    images: [photo("sportswear-rest-track", "Athlete in a black vest resting on an outdoor track")],
  },
  {
    slug: "city-running-tee",
    code: "VM-032",
    name: "City running tee",
    kind: "sportswear",
    price: naira(22_000),
    description: "Loose grey running tee that dries fast on long city runs.",
    sizes: sizes(CLOTHING, ["L"]),
    images: [photo("sportswear-run-city", "Runner crossing a city street in motion")],
  },
  {
    slug: "black-cap",
    code: "VM-040",
    name: "Black cap",
    kind: "cap",
    price: naira(15_000),
    description: "Six panel cotton cap with a curved brim and an adjustable strap.",
    sizes: sizes(ONE_SIZE),
    images: [photo("cap-black-studio", "Side profile of a model in a black cap and hood")],
  },
  {
    slug: "washed-cap",
    code: "VM-041",
    name: "Washed cap",
    kind: "cap",
    price: naira(14_000),
    description: "Soft washed cotton cap with a low crown.",
    sizes: sizes(ONE_SIZE, ONE_SIZE),
    images: [
      photo("cap-striped-shirt", "Model in a washed cap and striped shirt, black and white"),
    ],
  },
  {
    slug: "black-beanie",
    code: "VM-050",
    name: "Black beanie",
    kind: "beanie",
    price: naira(12_000),
    description: "Ribbed wool blend beanie with a deep cuff.",
    sizes: sizes(ONE_SIZE),
    images: [photo("beanie-black-street", "Model in a black beanie on a city rooftop")],
  },
  {
    slug: "fisherman-beanie",
    code: "VM-051",
    name: "Fisherman beanie",
    kind: "beanie",
    price: naira(12_000),
    description: "Short fisherman beanie in chunky black knit, worn above the ears.",
    sizes: sizes(ONE_SIZE),
    images: [
      photo("beanie-black-studio", "Model touching the brim of a black beanie in low light"),
    ],
  },
];
