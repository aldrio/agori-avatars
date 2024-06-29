import { PieceId } from "../../avatars";

import eyeWear from "./eyeWear.png";
import shirt from "./shirt.png";
import eyebrows from "./eyebrows.png";
import eyes from "./eyes.png";
import facialHair from "./facialHair.png";
import hair from "./hair.png";
import mouth from "./mouth.png";
import face from "./face.png";
import backdropColor from "./backdropColor.png";
import nose from "./nose.png";
import ears from "./ears.png";
import hat from "./hat.png";

export const NavigationIcons: Partial<Record<PieceId, string>> = {
  eyeWear,
  shirt,
  eyebrows,
  eyes,
  facialHair,
  hair,
  mouth,
  face,
  backdropColor,
  nose,
  ears,
  hat,
} as const;
