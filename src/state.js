import { StateLeaf, StateTree } from "aspen";
import { Mode, MonoFont, TextFont, Theme } from "@/enums.js";
import {
  applyFocusMode,
  handleFontSizeChange,
  handleModeChange,
  handleMonoFont,
  handleMonospace,
  handleSettingsOpen,
  handleShowLineNumbers,
  handleTextFont,
  handleThemeChange,
  handleThemePickerOpen,
  handleToolbarCollapsed,
  handleTooltips,
  handleWideMode,
  handleWordCount,
  syncDiyColors,
  syncFullscreenIcon,
  updateLineNumbers,
  updateWordCount,
} from "@/state_functions.js";

const MIN_FONT_SIZE = 8;
const MAX_FONT_SIZE = 128;

class TypewriterState extends StateTree {
  namespace = "tw.";

  mode = StateLeaf.enum(Mode, {
    default: Mode.EDIT,
    onUpdate: [handleModeChange, updateWordCount, updateLineNumbers],
  });

  theme = StateLeaf.enum(Theme, {
    default: Theme.DAYLIGHT,
    bootMirror: true,
    onUpdate: [handleThemeChange],
  });

  editorText = StateLeaf.string({
    default: "",
    onUpdate: [updateWordCount, updateLineNumbers],
  });

  fileName = StateLeaf.string({
    default: "untitled.txt",
  });

  enableWideMode = StateLeaf.boolean({
    default: false,
    onUpdate: [handleWideMode],
  });

  showTooltips = StateLeaf.boolean({
    default: true,
    onUpdate: [handleTooltips],
  });

  showWordCount = StateLeaf.boolean({
    default: true,
    onUpdate: [handleWordCount],
  });

  diyBg = StateLeaf.string({
    default: "#000000",
    bootMirror: true,
    onUpdate: [syncDiyColors],
  });

  diyText = StateLeaf.string({
    default: "#00ff00",
    onUpdate: [syncDiyColors],
  });

  diyAccent = StateLeaf.string({
    default: "#00ff00",
    onUpdate: [syncDiyColors],
  });

  diyBorder = StateLeaf.string({
    default: "#ffffff",
    onUpdate: [syncDiyColors],
  });

  diyHover = StateLeaf.string({
    default: "#5c5c5c",
    onUpdate: [syncDiyColors],
  });

  diyMidGray = StateLeaf.string({
    default: "#bababa",
    onUpdate: [syncDiyColors],
  });

  fontSize = StateLeaf.number({
    default: 16,
    allowed: Array.from(
      { length: MAX_FONT_SIZE - MIN_FONT_SIZE + 1 },
      (_slot, index) => MIN_FONT_SIZE + index,
    ),
    migrate: function clampFontSize(old) {
      if (typeof old !== "number" || Number.isFinite(old) === false) {
        return 16;
      }
      return Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, Math.round(old)));
    },
    onUpdate: [handleFontSizeChange],
  });

  showLineNumbers = StateLeaf.boolean({
    default: false,
    onUpdate: [handleShowLineNumbers],
  });

  useMonospace = StateLeaf.boolean({
    default: false,
    onUpdate: [handleMonospace],
  });

  textFont = StateLeaf.enum(TextFont, {
    default: TextFont.GEORGIA,
    onUpdate: [handleTextFont],
  });

  monoFont = StateLeaf.enum(MonoFont, {
    default: MonoFont.CLASSIC,
    onUpdate: [handleMonoFont],
  });

  customTextFontName = StateLeaf.string({
    default: "",
  });

  customMonoFontName = StateLeaf.string({
    default: "",
  });

  fullscreen = StateLeaf.boolean({
    default: false,
    persistent: false,
    onUpdate: [syncFullscreenIcon],
  });

  settingsOpen = StateLeaf.boolean({
    default: false,
    persistent: false,
    onUpdate: [handleSettingsOpen],
  });

  fontsOpen = StateLeaf.boolean({
    default: false,
    persistent: false,
  });

  colorsOpen = StateLeaf.boolean({
    default: false,
    persistent: false,
  });

  themePickerOpen = StateLeaf.boolean({
    default: false,
    persistent: false,
    onUpdate: [handleThemePickerOpen],
  });

  toolbarCollapsed = StateLeaf.boolean({
    default: true,
    persistent: false,
    onUpdate: [handleToolbarCollapsed],
  });

  focusMode = StateLeaf.boolean({
    default: false,
    persistent: false,
    onUpdate: [applyFocusMode],
  });
}

export const state = await TypewriterState.create();
