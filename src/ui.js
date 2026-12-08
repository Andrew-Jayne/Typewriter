import { Dom } from "aspen";
import { Mode } from "@/enums.js";
import { state } from "@/state.js";
import { discardPendingEditorText, flushEditorText } from "@/views/editor.js";

function toggleFullscreen() {
  switch (document.fullscreenElement === null) {
    case true:
      document.documentElement.requestFullscreen();
      return;
    case false:
      document.exitFullscreen();
      return;
  }
}

function handleFullscreenChange() {
  state.fullscreen.update(document.fullscreenElement !== null);
}

/**
 * @param {import("@/enums.js").ThemeName} theme
 */
function selectTheme(theme) {
  state.themePickerOpen.update(false);
  state.theme.update(theme);
}

function toggleMode() {
  state.mode.update(Mode.next(state.mode.value));
  const modeToggle = Dom.getButton("mode-toggle");
  modeToggle.classList.remove("flash");
  void modeToggle.offsetWidth;
  modeToggle.classList.add("flash");
  modeToggle.addEventListener(
    "animationend",
    function endFlash() {
      modeToggle.classList.remove("flash");
    },
    { once: true },
  );
}

function clearText() {
  flushEditorText();
  if (state.editorText.value.trim() === "") {
    return;
  }
  if (confirm("Are you sure you want to clear all text?") === true) {
    discardPendingEditorText();
    state.editorText.update("");
    state.fileName.update("untitled.txt");
    state.mode.update(Mode.EDIT);
  }
}

/**
 * @param {Event} event
 */
async function handleFileSelect(event) {
  if (event.currentTarget instanceof HTMLInputElement === false) return;
  const input = event.currentTarget;
  if (input.files === null) return;
  const file = input.files.item(0);
  if (file === null) return;

  try {
    state.editorText.update((await file.text()).replace(/\r\n?/g, "\n"));
    discardPendingEditorText();
    state.fileName.update(file.name);
    state.mode.update(Mode.EDIT);
  } catch (error) {
    console.error(`Could not read ${file.name}`, error);
  } finally {
    input.value = "";
  }
}

function saveFile() {
  flushEditorText();
  const fileName = prompt("Save as:", state.fileName.value);
  if (fileName === null || fileName.trim().length === 0) {
    return;
  }
  state.fileName.update(fileName.trim());
  const url = URL.createObjectURL(
    new Blob([state.editorText.value], { type: "text/plain" }),
  );
  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = fileName.trim();
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
  URL.revokeObjectURL(url);
}

export {
  clearText,
  handleFileSelect,
  handleFullscreenChange,
  saveFile,
  selectTheme,
  toggleFullscreen,
  toggleMode,
};
