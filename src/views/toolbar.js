import { Dom, View } from "aspen";
import { Theme } from "@/enums.js";
import { state } from "@/state.js";
import {
  clearText,
  handleFileSelect,
  saveFile,
  selectTheme,
  toggleFullscreen,
  toggleMode,
} from "@/ui.js";
import TOOLBAR_HTML from "@/views/toolbar.html?raw";

export const ToolbarView = View.define({
  html: TOOLBAR_HTML,
  refs: {
    toolbar: HTMLDivElement,
    open: HTMLDivElement,
    close: HTMLButtonElement,
    openFile: HTMLButtonElement,
    clear: HTMLButtonElement,
    save: HTMLButtonElement,
    modeToggle: HTMLButtonElement,
    themePicker: HTMLDivElement,
    themeToggle: HTMLButtonElement,
    settings: HTMLButtonElement,
    fullscreen: HTMLButtonElement,
    fileInput: HTMLInputElement,
  },
  setup(view) {
    const refs = view.refs;

    view.on(refs.open, "click", function expandToolbar() {
      state.toolbarCollapsed.update(false);
    });
    view.on(refs.close, "click", function collapseToolbar() {
      state.toolbarCollapsed.update(true);
    });
    view.on(refs.openFile, "click", function chooseFile() {
      refs.fileInput.click();
    });
    view.on(refs.fileInput, "change", handleFileSelect);
    view.on(refs.clear, "click", clearText);
    view.on(refs.save, "click", saveFile);
    view.on(refs.modeToggle, "click", toggleMode);
    view.on(refs.fullscreen, "click", toggleFullscreen);
    view.on(refs.settings, "click", function toggleSettings() {
      state.settingsOpen.toggle();
    });

    view.on(refs.themeToggle, "click", function toggleThemePicker() {
      state.themePickerOpen.toggle();
    });
    view.on(document, "click", function closeThemePickerOnClickAway(event) {
      if (
        event.target instanceof Node &&
        refs.themePicker.contains(event.target) === false
      ) {
        state.themePickerOpen.update(false);
      }
    });
    for (const option of Dom.queryAll(
      ".theme-option[data-theme]",
      HTMLButtonElement,
      refs.themePicker,
    )) {
      const theme = Dom.getData(option, "theme");
      if (Theme.has(theme) === false) {
        throw new Error(`Theme option has unknown theme "${theme}"`);
      }
      view.on(option, "click", function pickTheme() {
        selectTheme(theme);
      });
    }
  },
});
