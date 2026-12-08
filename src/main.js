import { Dom } from "aspen";
import { Mode } from "@/enums.js";
import { loadStoredFonts } from "@/fonts.js";
import { buildIcons } from "@/icons.js";
import { state } from "@/state.js";
import { handleFullscreenChange, saveFile, toggleMode } from "@/ui.js";
import { discardPendingEditorText, flushEditorText } from "@/views/editor.js";
import { SettingsView, setCustomFont } from "@/views/settings.js";
import { ToolbarView } from "@/views/toolbar.js";
import { WorkspaceView } from "@/views/workspace.js";

/**
 * @param {KeyboardEvent} keyEvent
 */
function handleKeydown(keyEvent) {
  if (keyEvent.repeat === true) {
    return;
  }
  const modifierHeld = keyEvent.metaKey === true || keyEvent.ctrlKey === true;
  if (keyEvent.key === "Tab" && state.mode.value === Mode.EDIT) {
    keyEvent.preventDefault();
    const textarea = Dom.getTextArea("editor");
    const start = textarea.selectionStart;
    textarea.value =
      textarea.value.substring(0, start) +
      "\t" +
      textarea.value.substring(textarea.selectionEnd);
    textarea.selectionStart = start + 1;
    textarea.selectionEnd = start + 1;
    state.editorText.update(textarea.value);
    discardPendingEditorText();
  }

  if (modifierHeld === true && keyEvent.key === "s") {
    keyEvent.preventDefault();
    saveFile();
  }
  if (modifierHeld === true && keyEvent.key === "d") {
    keyEvent.preventDefault();
    state.themePickerOpen.toggle();
  }
  if (modifierHeld === true && keyEvent.key === "r") {
    keyEvent.preventDefault();
    toggleMode();
  }
  if (modifierHeld === true && keyEvent.key === ",") {
    keyEvent.preventDefault();
    state.settingsOpen.toggle();
  }
}

async function main() {
  ToolbarView.mount(document.body);
  WorkspaceView.mount(document.body);
  SettingsView.mount(document.body);
  buildIcons();

  document.addEventListener("keydown", handleKeydown);
  document.addEventListener("fullscreenchange", handleFullscreenChange);
  window.addEventListener("pagehide", flushEditorText);
  document.addEventListener("visibilitychange", flushEditorText);

  await state.validateStorage();
  for (const slot of await loadStoredFonts()) {
    setCustomFont(slot, "");
  }
  state.bootstrap();
  window.scrollTo(0, 0);
}

main();
