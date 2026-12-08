import { Enum } from "aspen";
import darkness from "./icons/darkness.svg?raw";
import dawn from "./icons/dawn.svg?raw";
import daylight from "./icons/daylight.svg?raw";
import diy from "./icons/diy.svg?raw";
import dusk from "./icons/dusk.svg?raw";

const Mode = Enum.define({
  EDIT: "edit",
  VIEW: "view",
});

const DiyField = Enum.define({
  BG: "bg",
  TEXT: "text",
  ACCENT: "accent",
  BORDER: "border",
  HOVER: "hover",
  MID_GRAY: "mid-gray",
});

/** @typedef {import("aspen").EnumValue<typeof DiyField>} DiyFieldName */

const DiyStateKeys = Object.freeze({
  [DiyField.BG]: "diyBg",
  [DiyField.TEXT]: "diyText",
  [DiyField.ACCENT]: "diyAccent",
  [DiyField.BORDER]: "diyBorder",
  [DiyField.HOVER]: "diyHover",
  [DiyField.MID_GRAY]: "diyMidGray",
});

const Theme = Enum.define({
  DAWN: "dawn",
  DAYLIGHT: "daylight",
  DUSK: "dusk",
  DARKNESS: "darkness",
  DIY: "diy",
});

/** @typedef {import("aspen").EnumValue<typeof Theme>} ThemeName */

const ThemeClasses = Object.freeze({
  [Theme.DAYLIGHT]: "daylight-mode",
  [Theme.DAWN]: "dawn-mode",
  [Theme.DUSK]: "dusk-mode",
  [Theme.DARKNESS]: "darkness-mode",
  [Theme.DIY]: "diy-mode",
});

const ThemeIcons = Object.freeze({
  [Theme.DAYLIGHT]: daylight,
  [Theme.DAWN]: dawn,
  [Theme.DUSK]: dusk,
  [Theme.DARKNESS]: darkness,
  [Theme.DIY]: diy,
});

const TextFont = Enum.define({
  GEORGIA: "georgia",
  CHICAGO: "chicago",
  TNR: "tnr",
  HELVETICA: "helvetica",
  CUSTOM: "custom",
});

const MonoFont = Enum.define({
  CLASSIC: "classic",
  DEFAULT: "default",
  CUSTOM: "custom",
});

const FontSlot = Enum.define({
  TEXT: "text",
  MONO: "mono",
});

/** @typedef {import("aspen").EnumValue<typeof FontSlot>} FontSlotName */

export {
  DiyField,
  DiyStateKeys,
  FontSlot,
  Mode,
  MonoFont,
  TextFont,
  Theme,
  ThemeClasses,
  ThemeIcons,
};
