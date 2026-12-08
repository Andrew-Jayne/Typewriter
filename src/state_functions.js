import { Dom } from "aspen";
import { DiyField, DiyStateKeys, Mode, ThemeClasses, ThemeIcons } from "@/enums.js";
import { state } from "@/state.js";
import { EditorView, flushEditorText } from "@/views/editor.js";
import { ReaderView } from "@/views/reader.js";

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

function handleThemeChange() {
  const theme = state.theme.value;
  Dom.getElement("theme-toggle").innerHTML = ThemeIcons[theme];
  document.body.classList.remove(...Object.values(ThemeClasses));
  document.body.classList.add(ThemeClasses[theme]);
}

function syncDiyColors() {
  for (const field of DiyField.values) {
    const hexColor = state[DiyStateKeys[field]].value;
    if (HEX_COLOR.test(hexColor) === false) {
      throw new Error(`Invalid color for "${field}": ${hexColor}`);
    }
    Dom.getInput(`diy-${field}-hex`).value = hexColor;
    Dom.getInput(`diy-${field}-picker`).value = hexColor;
    document.body.style.setProperty(`--diy-${field}`, hexColor);
  }
}

function handleShowLineNumbers() {
  if (state.mode.value === Mode.VIEW) {
    return;
  }
  const isShown = state.showLineNumbers.value;
  Dom.getElement("line-numbers").hidden = isShown === false;
  Dom.query(".edit-mode", HTMLElement).classList.toggle("no-wrap", isShown);
}

function handleMonospace() {
  document.body.classList.toggle("monospace", state.useMonospace.value);
}

function handleTextFont() {
  document.documentElement.dataset.font = state.textFont.value;
}

function handleMonoFont() {
  document.documentElement.dataset.monoFont = state.monoFont.value;
}

function handleWideMode() {
  Dom.getElement("typewriter-container").classList.toggle(
    "wide",
    state.enableWideMode.value,
  );
}

function handleTooltips() {
  document.body.classList.toggle("no-tooltips", state.showTooltips.value === false);
}

function handleWordCount() {
  Dom.getElement("word-count").hidden = state.showWordCount.value === false;
}

function handleFontSizeChange() {
  const fontSize = `${state.fontSize.value}px`;
  switch (state.mode.value) {
    case Mode.EDIT:
      Dom.getTextArea("editor").style.fontSize = fontSize;
      Dom.getElement("line-numbers").style.fontSize = fontSize;
      return;
    case Mode.VIEW:
      Dom.getElement("view-mode").style.fontSize = fontSize;
      return;
  }
}

function handleModeChange() {
  flushEditorText();
  const container = Dom.getElement("typewriter-container");
  const editIcon = Dom.getElement("icon-edit-mode");
  const viewIcon = Dom.getElement("icon-view-mode");
  const modeToggle = Dom.getButton("mode-toggle");

  switch (state.mode.value) {
    case Mode.VIEW:
      ReaderView.replace(container);
      editIcon.classList.add("hidden");
      viewIcon.classList.remove("hidden");
      modeToggle.dataset.tooltip = "Switch to editor";
      return;
    case Mode.EDIT:
      EditorView.replace(container);
      editIcon.classList.remove("hidden");
      viewIcon.classList.add("hidden");
      modeToggle.dataset.tooltip = "Switch to reader";
      return;
  }
}

function syncFullscreenIcon() {
  const isFullscreen = state.fullscreen.value;
  Dom.getElement("icon-fullscreen-enter").classList.toggle("hidden", isFullscreen);
  Dom.getElement("icon-fullscreen-exit").classList.toggle(
    "hidden",
    isFullscreen === false,
  );
}

function applyFocusMode() {
  Dom.getElement("toolbar").hidden = state.focusMode.value;
}

function handleSettingsOpen() {
  Dom.getElement("settings-modal").classList.toggle("show", state.settingsOpen.value);
}

function handleThemePickerOpen() {
  const isOpen = state.themePickerOpen.value;
  const menu = Dom.getElement("theme-picker-menu");
  if (isOpen === true) {
    for (const option of Dom.queryAll(".theme-option", HTMLElement, menu)) {
      option.classList.toggle("active", option.dataset.theme === state.theme.value);
    }
  }
  menu.classList.toggle("show", isOpen);
}

function handleToolbarCollapsed() {
  Dom.getElement("toolbar").classList.toggle("collapsed", state.toolbarCollapsed.value);
}

function updateLineNumbers() {
  if (state.showLineNumbers.value === false || state.mode.value !== Mode.EDIT) {
    return;
  }
  Dom.getElement("line-numbers").textContent = Array.from(
    { length: state.editorText.value.split("\n").length },
    (_line, index) => String(index + 1),
  ).join("\n");
}

const NUMBER_FORMAT = new Intl.NumberFormat("en-US");

function updateWordCount() {
  const trimmed = state.editorText.value.trim();
  let wordCount = 0;
  if (trimmed.length > 0) {
    // Split on any run of whitespace (spaces, tabs, newlines).
    wordCount = trimmed.split(/\s+/).length;
  }
  Dom.getElement("word-count").textContent =
    `${NUMBER_FORMAT.format(wordCount)} words · ${NUMBER_FORMAT.format(trimmed.length)} characters`;
}

export {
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
};
