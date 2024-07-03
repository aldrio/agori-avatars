import { PieceId } from "../data";

/** Magical numbers to scale pieces by to make them align nicely for individual display */
export const PieceTransforms: Record<
  PieceId,
  { scale?: number; translateX?: number; translateY?: number }
> = {
  backdropColor: {},
  mouth: {
    translateY: -145,
    translateX: -125,
    scale: 3.5,
  },
  shirtColor: {
    scale: 3.0,
    translateX: -100,
    translateY: -200,
  },
  hatColor: {
    scale: 1.5,
    translateX: -25,
    translateY: 12,
  },
  eyeWear: {
    scale: 1.5,
    translateX: -25,
    translateY: -20,
  },
  nose: {
    scale: 5.0,
    translateX: -200,
    translateY: -200,
  },
  eyebrows: {
    scale: 2.5,
    translateX: -75,
    translateY: -50,
  },
  eyes: {
    scale: 2.5,
    translateX: -75,
    translateY: -65,
  },
  face: {},
  skinColor: {
    scale: 1.5,
    translateX: -25,
    translateY: -25,
  },
  hairColor: {
    scale: 1.5,
    translateX: -25,
    translateY: -10,
  },
  facialHair: {
    scale: 1.5,
    translateX: -25,
    translateY: -35,
  },
  facialHairColor: {
    scale: 2.5,
    translateX: -75,
    translateY: -90,
  },
  hair: {},
  ears: {},
  hat: {},
  shirt: {
    scale: 1.5,
    translateX: -25,
    translateY: -50,
  },
  shirtGraphic: {},
};
