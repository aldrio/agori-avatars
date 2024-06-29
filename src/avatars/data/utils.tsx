import * as SVG from "../content";
import { useAvatarPrefix } from "../avatar/context";

import { PieceId, PieceVariantId, Variant } from ".";

export interface Color {
  id: string;
  color: string;
  colorShadow: string;
  colorHighlight: string;
}

export function variantsFromColors({
  pieceId,
  modifiers = [],
  colors,
}: {
  pieceId: string;
  modifiers?: PieceId[];
  colors: Color[];
}) {
  return colors.reduce<Record<PieceVariantId, Variant>>(
    (
      acc,
      { id, color, colorShadow = "#000000", colorHighlight = "#FFFFFF" },
    ) => ({
      ...acc,
      [id]: {
        id,
        modifiers,
        color,
        Component: () => {
          const prefix = useAvatarPrefix();
          return (
            <>
              <SVG.Color id={`${prefix}${pieceId}Pattern`} color={color} />
              <SVG.Color
                id={`${prefix}${pieceId}ShadowPattern`}
                color={colorShadow}
              />
              <SVG.Color
                id={`${prefix}${pieceId}HighlightPattern`}
                color={colorHighlight}
              />
            </>
          );
        },
      },
    }),
    {},
  );
}

export function variantsFromComponents({
  pieceId,
  commonModifiers = [],
  components,
}: {
  pieceId: string;
  commonModifiers?: PieceId[];
  components: {
    id: string;
    Component: (props: { id: string }) => JSX.Element;
    overrideModifiers?: PieceId[];
  }[];
}) {
  return components.reduce<Record<PieceVariantId, Variant>>(
    (acc, { id, Component, overrideModifiers }) => ({
      ...acc,
      [id]: {
        id,
        modifiers: overrideModifiers ? overrideModifiers : commonModifiers,
        Component: () => {
          const prefix = useAvatarPrefix();

          return <Component id={`${prefix}${pieceId}`} />;
        },
      },
    }),
    {},
  );
}

export function hairVariantsFromComponents({
  commonModifiers = [],
  components,
}: {
  commonModifiers?: PieceId[];
  components: {
    id: string;
    FrontComponent: (props: { id: string; mask?: string }) => JSX.Element;
    BackComponent: (props: { id: string; mask?: string }) => JSX.Element;
    overrideModifiers?: PieceId[];
  }[];
}) {
  return components.reduce<Record<PieceVariantId, Variant>>(
    (acc, { id, FrontComponent, BackComponent, overrideModifiers }) => ({
      ...acc,
      [id]: {
        id,
        modifiers: overrideModifiers ? overrideModifiers : commonModifiers,
        Component: () => {
          const prefix = useAvatarPrefix();
          return (
            <>
              <BackComponent id={`${prefix}hairBack`} />
              <FrontComponent id={`${prefix}hairFront`} />
            </>
          );
        },
      },
    }),
    {},
  );
}

export const Colors: Record<string, Color> = {
  Blue: {
    id: "Blue",
    color: "#3c74b5",
    colorShadow: "#163274",
    colorHighlight: "#aacee4",
  },
  Red: {
    id: "Red",
    color: "#b53c3c",
    colorShadow: "#741616",
    colorHighlight: "#e4aaaa",
  },
  Orange: {
    id: "Orange",
    color: "#f05321",
    colorShadow: "#a0310e",
    colorHighlight: "#e4bfaa",
  },
  Yellow: {
    id: "Yellow",
    color: "#f6ef3f",
    colorShadow: "#9a940d",
    colorHighlight: "#aae4b3",
  },
  Teal: {
    id: "Teal",
    color: "#3cb5ae",
    colorShadow: "#167452",
    colorHighlight: "#aae4cc",
  },
  Green: {
    id: "Green",
    color: "#54b53c",
    colorShadow: "#2e7416",
    colorHighlight: "#bde4aa",
  },
  Purple: {
    id: "Purple",
    color: "#463cb5",
    colorShadow: "#2e1674",
    colorHighlight: "#afaae4",
  },
  Plumb: {
    id: "Plumb",
    color: "#8e3cb5",
    colorShadow: "#721674",
    colorHighlight: "#c4aae4",
  },
  Pink: {
    id: "Pink",
    color: "#f8bafa",
    colorShadow: "#e594f2",
    colorHighlight: "#f1d3f6",
  },
  Black: {
    id: "Black",
    color: "#1f1f1f",
    colorShadow: "#010c0e",
    colorHighlight: "#3e3e3e",
  },
  Grey: {
    id: "Grey",
    color: "#5f5f5f",
    colorShadow: "#252525",
    colorHighlight: "#8c8c8c",
  },
  White: {
    id: "White",
    color: "#f4f4f4",
    colorShadow: "#dedede",
    colorHighlight: "#ffffff",
  },
} as const;

export const FacialHairColors: Record<string, Color> = {
  Dark: {
    id: "Dark",
    color: "#073f4a",
    colorShadow: "#010c0e",
    colorHighlight: "#238498",
  },
  Brown: {
    id: "Brown",
    color: "#4a1f07",
    colorShadow: "#0e0101",
    colorHighlight: "#a05a27",
  },
  LightBrown: {
    id: "LightBrown",
    color: "#4a2707",
    colorShadow: "#0e0801",
    colorHighlight: "#984d23",
  },
  Auburn: {
    id: "Auburn",
    color: "#4a1707",
    colorShadow: "#0e0201",
    colorHighlight: "#982a23",
  },
  Ginger: {
    id: "Ginger",
    color: "#98460b",
    colorShadow: "#6d340a",
    colorHighlight: "#b76030",
  },
  Blonde: {
    id: "Blonde",
    color: "#ebef29",
    colorShadow: "#e3d12e",
    colorHighlight: "#fdff97",
  },
  DirtyBlonde: {
    id: "DirtyBlonde",
    color: "#d3bf03",
    colorShadow: "#c58e00",
    colorHighlight: "#f9cb57",
  },
  DarkPurple: {
    id: "DarkPurple",
    color: "#41074a",
    colorShadow: "#0a010e",
    colorHighlight: "#802398",
  },
  Red: {
    id: "Red",
    color: "#4a0707",
    colorShadow: "#0e0101",
    colorHighlight: "#982323",
  },
  DarkGreen: {
    id: "DarkGreen",
    color: "#184a07",
    colorShadow: "#010e02",
    colorHighlight: "#239860",
  },
  HotPink: {
    id: "HotPink",
    color: "#ff92f4",
    colorShadow: "#f469e6",
    colorHighlight: "#ffb6f8",
  },
  DarkBlue: {
    id: "DarkBlue",
    color: "#07164a",
    colorShadow: "#01020e",
    colorHighlight: "#233d98",
  },
  LightBlue: {
    id: "LightBlue",
    color: "#52dcf6",
    colorShadow: "#1ecff2",
    colorHighlight: "#8fedff",
  },
  LightPink: {
    id: "LightPink",
    color: "#ffc6eb",
    colorShadow: "#ffaef2",
    colorHighlight: "#ffe4f9",
  },
  LightGreen: {
    id: "LightGreen",
    color: "#2ee01f",
    colorShadow: "#64af2a",
    colorHighlight: "#94e928",
  },
  LightPurple: {
    id: "LightPurple",
    color: "#6f2fd8",
    colorShadow: "#6221b6",
    colorHighlight: "#8759e9",
  },
  Orange: {
    id: "Orange",
    color: "#ff5b27",
    colorShadow: "#db4b1d",
    colorHighlight: "#fe965c",
  },
} as const;
