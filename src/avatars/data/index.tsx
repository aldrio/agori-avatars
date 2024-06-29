import * as SVG from "../content";

import {
  Colors,
  FacialHairColors,
  hairVariantsFromComponents,
  variantsFromColors,
  variantsFromComponents,
} from "./utils";

/**
 * List of piece types
 */
export const PieceIds = [
  "backdropColor",
  "face",
  "skinColor",
  "hair",
  "hairColor",
  "facialHair",
  "facialHairColor",
  "eyes",
  "eyebrows",
  "mouth",
  "nose",
  "eyeWear",
  "ears",
  "hat",
  "hatColor",
  "shirt",
  "shirtColor",
  "shirtGraphic",
] as const;

/**
 * Type of a Piece Id
 */
export type PieceId = (typeof PieceIds)[number];

/**
 * Type of a Piece variant
 */
export type PieceVariantId = string;

/**
 * A Piece is a representation of an atomic editable feature. Face, nose, shirt, etc
 */
export type Piece = {
  /**
   * If this is a top level feature that should be presented to the user
   */
  topLevel: boolean;

  /**
   * Variations of this Piece
   */
  variants: Record<PieceVariantId, Variant>;
};

/**
 * Varaint represents a variation of a Piece
 */
export type Variant = {
  id: string;

  /**
   * PieceIds that can further modify this variant. It's dependencies
   *
   * `hairColor` would be a modifier for `hair`
   */
  modifiers: PieceId[];

  /**
   * SVG component to render this Variant
   */
  Component?: () => JSX.Element;

  /**
   * Some components only represent a color
   */
  color?: string;
};

/**
 * An object representing a full avatar design
 */
export type AvatarDesignData = Record<PieceId, PieceVariantId>;

/**
 * Map of avatar piece types to ids
 */
export const Pieces: Record<PieceId, Piece> = {
  backdropColor: {
    topLevel: true,
    variants: variantsFromColors({
      pieceId: "backdropColor",
      colors: [...Object.values(Colors)],
    }),
  },
  face: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "face",
      commonModifiers: ["skinColor"],
      components: [
        {
          id: "Human",
          Component: SVG.FaceHuman,
        },
        { id: "Cat", Component: SVG.FaceCat, overrideModifiers: [] },
        { id: "Dog", Component: SVG.FaceDog, overrideModifiers: [] },
      ],
    }),
  },
  skinColor: {
    topLevel: false,
    variants: variantsFromColors({
      pieceId: "skinColor",
      colors: [
        {
          id: "Green",
          color: "#B9EE85",
          colorShadow: "#98C980",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "Pink",
          color: "#F69CE8",
          colorShadow: "#CD89B2",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "Blue",
          color: "#9CCBF6",
          colorShadow: "#79A3F5",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "Yellow",
          color: "#F8D25C",
          colorShadow: "#DEBA5F",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "1",
          color: "#FFD6BA",
          colorShadow: "#EC9481",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "2",
          color: "#F6C09C",
          colorShadow: "#E96346",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "3",
          color: "#F3A770",
          colorShadow: "#D46851",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "4",
          color: "#E3833F",
          colorShadow: "#BA4F38",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "5",
          color: "#B35C1D",
          colorShadow: "#793020",
          colorHighlight: "#FFFDFB",
        },
        {
          id: "6",
          color: "#74360A",
          colorShadow: "#4A1D13",
          colorHighlight: "#FFFDFB",
        },
      ],
    }),
  },
  hair: {
    topLevel: true,
    variants: hairVariantsFromComponents({
      commonModifiers: ["hairColor"],
      components: [
        {
          id: "None",
          overrideModifiers: [],
          FrontComponent: () => <></>,
          BackComponent: () => <></>,
        },
        {
          id: "WomanLong",
          FrontComponent: SVG.HairFrontWomanLong,
          BackComponent: SVG.HairBackWomanLong,
        },
        {
          id: "WomanMedium",
          FrontComponent: SVG.HairFrontWomanMedium,
          BackComponent: SVG.HairBackWomanLong,
        },
        {
          id: "MenShort",
          FrontComponent: SVG.HairFrontMenShort,
          BackComponent: SVG.HairBackMenShort,
        },
        {
          id: "Mohawk",
          FrontComponent: SVG.HairFrontMohawk,
          BackComponent: SVG.HairBackMohawk,
        },
        {
          id: "Flattop",
          FrontComponent: SVG.HairFrontFlattop,
          BackComponent: SVG.HairBackFlattop,
        },
        {
          id: "SuaveLeft",
          FrontComponent: SVG.HairFrontSuaveLeft,
          BackComponent: SVG.HairBackSuaveLeft,
        },
        {
          id: "CurlyLong",
          FrontComponent: SVG.HairFrontCurlyLong,
          BackComponent: SVG.HairBackCurlyLong,
        },
        {
          id: "LongWavy",
          FrontComponent: SVG.HairFrontLongWavy,
          BackComponent: SVG.HairBackLongWavy,
        },
        {
          id: "SuaveRight",
          FrontComponent: SVG.HairFrontSuaveRight,
          BackComponent: SVG.HairBackSuaveRight,
        },
        {
          id: "LongBang",
          FrontComponent: SVG.HairFrontLongBang,
          BackComponent: SVG.HairBackLongBang,
        },
        {
          id: "CurlyMedium",
          FrontComponent: SVG.HairFrontCurlyMedium,
          BackComponent: SVG.HairBackCurlyMedium,
        },
        {
          id: "ShortCurly",
          FrontComponent: SVG.HairFrontShortCurly,
          BackComponent: SVG.HairBackShortCurly,
        },
        {
          id: "Norma",
          FrontComponent: SVG.HairFrontNorma,
          BackComponent: SVG.HairBackNorma,
        },
        {
          id: "Ponytail",
          FrontComponent: SVG.HairFrontPonytail,
          BackComponent: SVG.HairBackPonytail,
        },
        {
          id: "ShortWavy",
          FrontComponent: SVG.HairFrontShortWavy,
          BackComponent: SVG.HairBackShortWavy,
        },
        {
          id: "MiddlePart",
          FrontComponent: SVG.HairFrontMiddlePart,
          BackComponent: SVG.HairBackMiddlePart,
        },
        {
          id: "ChoppedBangs",
          FrontComponent: SVG.HairFrontChoppedBangs,
          BackComponent: SVG.HairBackChoppedBangs,
        },
        {
          id: "CurlyBun",
          FrontComponent: SVG.HairFrontCurlyBun,
          BackComponent: SVG.HairBackCurlyBun,
        },
        {
          id: "Pigtails",
          FrontComponent: SVG.HairFrontPigtails,
          BackComponent: SVG.HairBackPigtails,
        },
        {
          id: "CuteHair",
          FrontComponent: SVG.HairFrontCuteHair,
          BackComponent: SVG.HairBackCuteHair,
        },
        {
          id: "Buzzcut",
          FrontComponent: SVG.HairFrontBuzzcut,
          BackComponent: SVG.HairBackBuzzcut,
        },
        {
          id: "MessyPonytail",
          FrontComponent: SVG.HairFrontMessyPonytail,
          BackComponent: SVG.HairBackMessyPonytail,
        },
        {
          id: "AfroPuff",
          FrontComponent: SVG.HairFrontAfroPuff,
          BackComponent: SVG.HairBackAfroPuff,
        },
        {
          id: "CurlyCowlick",
          FrontComponent: SVG.HairFrontCurlyCowlick,
          BackComponent: SVG.HairBackCurlyCowlick,
        },
      ],
    }),
  },
  hairColor: {
    topLevel: false,
    variants: variantsFromColors({
      pieceId: "hairColor",
      colors: [
        Colors.Black,
        Colors.Grey,
        Colors.White,
        ...Object.values(FacialHairColors),
      ],
    }),
  },
  facialHair: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "facialHair",
      commonModifiers: ["facialHairColor"],
      components: [
        { id: "None", Component: () => <></>, overrideModifiers: [] },
        {
          id: "BigMustache",
          Component: SVG.FacialHairBigMustache,
        },
        {
          id: "SmallMustache",
          Component: SVG.FacialHairSmallMustache,
        },
        {
          id: "ShortBeard",
          Component: SVG.FacialHairShortBeard,
        },
        {
          id: "LongBeard",
          Component: SVG.FacialHairLongBeard,
        },
      ],
    }),
  },
  facialHairColor: {
    topLevel: false,
    variants: variantsFromColors({
      pieceId: "facialHairColor",
      colors: [
        Colors.Black,
        Colors.Grey,
        Colors.White,
        ...Object.values(FacialHairColors),
      ],
    }),
  },
  eyes: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "eyes",
      components: [
        { id: "Happy", Component: SVG.EyesHappy },
        { id: "Dead", Component: SVG.EyesDead },
        { id: "Cry", Component: SVG.EyesCry },
        { id: "Crazy", Component: SVG.EyesCrazy },
        { id: "Regular", Component: SVG.EyesRegular },
        { id: "Winking", Component: SVG.EyesWinking },
        { id: "Hearts", Component: SVG.EyesHearts },
        { id: "Mad", Component: SVG.EyesMad },
        { id: "Squint", Component: SVG.EyesSquint },
        { id: "Squinting", Component: SVG.EyesSquinting },
        { id: "Scary", Component: SVG.EyesScary },
        { id: "Sleepy", Component: SVG.EyesSleepy },
      ],
    }),
  },
  eyebrows: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "eyebrows",
      components: [
        { id: "Angry", Component: SVG.EyebrowsAngry },
        { id: "Big", Component: SVG.EyebrowsBig },
        { id: "Confused", Component: SVG.EyebrowsConfused },
        { id: "Fear", Component: SVG.EyebrowsFear },
        { id: "Scar", Component: SVG.EyebrowsScar },
        { id: "Normal", Component: SVG.EyebrowsNormal },
        { id: "Happy", Component: SVG.EyebrowsHappy },
        { id: "Insecure", Component: SVG.EyebrowsInsecure },
        { id: "Think", Component: SVG.EyebrowsThink },
        { id: "Suprised", Component: SVG.EyebrowsSurprised },
        { id: "Sad", Component: SVG.EyebrowsSad },
        { id: "Unibrow", Component: SVG.EyebrowsUnibrow },
      ],
    }),
  },
  mouth: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "mouth",
      components: [
        { id: "Scream", Component: SVG.MouthScream },
        { id: "Tongue", Component: SVG.MouthTongue },
        { id: "Lips", Component: SVG.MouthLips },
        { id: "Hungry", Component: SVG.MouthHungry },
        { id: "Surprised", Component: SVG.MouthSurprised },
        { id: "Smirk", Component: SVG.MouthSmirk },
        { id: "OpenSmile", Component: SVG.MouthOpenSmile },
        { id: "Grimace", Component: SVG.MouthGrimace },
        { id: "Vomit", Component: SVG.MouthVomit },
        { id: "Serious", Component: SVG.MouthSerious },
        { id: "Twinkle", Component: SVG.MouthTwinkle },
        { id: "Frown", Component: SVG.MouthFrown },
      ],
    }),
  },
  nose: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "nose",
      commonModifiers: ["skinColor"],
      components: [
        { id: "Big", Component: SVG.NoseBig },
        { id: "Nostrils", Component: SVG.NoseNostrils },
        { id: "Small", Component: SVG.NoseSmall },
      ],
    }),
  },
  eyeWear: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "eyeWear",
      components: [
        { id: "None", Component: () => <></>, overrideModifiers: [] },
        { id: "EyePatch", Component: SVG.EyewearEyePatch },
        { id: "Glasses", Component: SVG.EyewearGlasses },
        { id: "HeartGlasses", Component: SVG.EyewearHeartGlasses },
        { id: "Monocle", Component: SVG.EyewearMonocle },
        { id: "Sunglasses", Component: SVG.EyewearSunglasses },
      ],
    }),
  },
  ears: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "ears",
      commonModifiers: ["skinColor"],
      components: [
        { id: "Human", Component: SVG.EarsHuman },
        { id: "Elf", Component: SVG.EarsElf },
        { id: "Cat", Component: SVG.EarsCat, overrideModifiers: [] },
        { id: "Dog", Component: SVG.EarsDog, overrideModifiers: [] },
      ],
    }),
  },
  hat: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "hat",
      commonModifiers: ["hatColor"],
      components: [
        { id: "None", Component: () => <></>, overrideModifiers: [] },
        { id: "Flappy", Component: SVG.HatFlappy },
        { id: "Turban", Component: SVG.HatTurban },
        { id: "Hijab", Component: SVG.HatHijab },
        { id: "Baseball", Component: SVG.HatBaseball },
        { id: "Beanie", Component: SVG.HatBeanie },
      ],
    }),
  },
  hatColor: {
    topLevel: false,
    variants: variantsFromColors({
      pieceId: "hatColor",
      colors: [
        Colors.White,
        Colors.Grey,
        Colors.Black,
        Colors.Blue,
        Colors.Red,
        Colors.Orange,
        Colors.Yellow,
        Colors.Teal,
        Colors.Green,
        Colors.Purple,
        Colors.Plumb,
        Colors.Pink,
      ],
    }),
  },
  shirt: {
    topLevel: true,
    variants: variantsFromComponents({
      pieceId: "shirt",
      commonModifiers: ["shirtColor"],
      components: [
        { id: "Hoodie", Component: SVG.ShirtHoodie },
        { id: "Blazer", Component: SVG.ShirtBlazer },
        { id: "VNeck", Component: SVG.ShirtVNeck },
        { id: "UNeck", Component: SVG.ShirtUNeck },
        { id: "Formal", Component: SVG.ShirtFormal },
        { id: "TankTop", Component: SVG.ShirtTankTop },
        { id: "Overalls", Component: SVG.ShirtOveralls },
      ],
    }),
  },
  shirtColor: {
    topLevel: false,
    variants: variantsFromColors({
      pieceId: "shirtColor",
      colors: [
        Colors.White,
        Colors.Grey,
        Colors.Black,
        Colors.Blue,
        Colors.Red,
        Colors.Orange,
        Colors.Yellow,
        Colors.Teal,
        Colors.Green,
        Colors.Purple,
        Colors.Plumb,
        Colors.Pink,
      ],
    }),
  },
  shirtGraphic: {
    topLevel: false,
    variants: {},
  },
};

export const TopLevelPieceTypeIds = PieceIds.filter((t) => Pieces[t].topLevel);

/**
 * Generate a random AvatarDesignData object
 */
export function getRandomAvatarDesignData(): AvatarDesignData {
  const design: AvatarDesignData = {} as AvatarDesignData;

  // results look better if the species is at least consistent
  // weight the species to be human more often
  const specieses = [
    "human",
    "human",
    "human",
    "human",
    "human",
    "human",
    "human",
    "human",
    "human",
    "human",
    "cat",
    "dog",
  ];

  const species = specieses[Math.floor(Math.random() * specieses.length)];

  PieceIds.forEach((pieceId) => {
    const { variants } = Pieces[pieceId];

    let v = Object.values(variants);

    // filter out variants that don't match the species
    if (pieceId === "face") {
      v = v.filter((variant) => {
        if (species === "cat") {
          return ["Cat"].includes(variant.id);
        } else if (species === "dog") {
          return ["Dog"].includes(variant.id);
        } else {
          return ["Human"].includes(variant.id);
        }
      });
    } else if (pieceId === "ears") {
      v = v.filter((variant) => {
        if (species === "cat") {
          return ["Cat"].includes(variant.id);
        } else if (species === "dog") {
          return ["Dog"].includes(variant.id);
        } else {
          return ["Human", "Elf"].includes(variant.id);
        }
      });
    }

    if (v.length > 0) {
      design[pieceId] = v[Math.floor(Math.random() * v.length)].id;
    }
  });

  return design;
}
