import { Bind, Dom, View } from "aspen";
import {
  DiyField,
  DiyStateKeys,
  FontSlot,
  MonoFont,
  TextFont,
  Theme,
} from "@/enums.js";
import { removeCustomFont, saveCustomFont } from "@/fonts.js";
import { state } from "@/state.js";
import SETTINGS_HTML from "@/views/settings.html?raw";

/**
 * @param {import("@/enums.js").FontSlotName} slot
 * @param {string} fileName empty string clears the custom font
 */
function setCustomFont(slot, fileName) {
  switch (slot) {
    case FontSlot.TEXT:
      state.customTextFontName.update(fileName);
      if (fileName !== "") {
        state.textFont.update(TextFont.CUSTOM);
      } else if (state.textFont.value === TextFont.CUSTOM) {
        state.textFont.update(TextFont.GEORGIA);
      }
      return;
    case FontSlot.MONO:
      state.customMonoFontName.update(fileName);
      if (fileName !== "") {
        state.monoFont.update(MonoFont.CUSTOM);
      } else if (state.monoFont.value === MonoFont.CUSTOM) {
        state.monoFont.update(MonoFont.CLASSIC);
      }
      return;
  }
}

/**
 * @param {HTMLElement} element
 * @param {unknown} error
 */
function showError(element, error) {
  if (error instanceof Error) {
    element.textContent = error.message;
  } else {
    element.textContent = String(error);
  }
}

const SettingsView = View.define({
  html: SETTINGS_HTML,
  refs: {
    overlay: HTMLDivElement,
    close: HTMLButtonElement,
    fontSize: HTMLInputElement,
    textFont: HTMLSelectElement,
    monoFont: HTMLSelectElement,
    fontError: HTMLDivElement,
    lineNumbers: HTMLInputElement,
    monospace: HTMLInputElement,
    wide: HTMLInputElement,
    tooltips: HTMLInputElement,
    wordCount: HTMLInputElement,
    focusMode: HTMLInputElement,
    diyError: HTMLDivElement,
    fontsFold: HTMLDetailsElement,
    colorsFold: HTMLDetailsElement,
  },
  setup(view) {
    const refs = view.refs;

    view.on(refs.overlay, "click", function closeOnBackdrop(event) {
      if (event.target === refs.overlay) {
        state.settingsOpen.update(false);
      }
    });
    view.on(refs.close, "click", function closeSettings() {
      state.settingsOpen.update(false);
    });

    for (const [fold, isOpen] of /** @type {const} */ ([
      [refs.fontsFold, state.fontsOpen],
      [refs.colorsFold, state.colorsOpen],
    ])) {
      view.bind(Bind.attribute(isOpen, fold, "open"));
      view.on(fold, "toggle", function syncFoldOpen() {
        isOpen.update(fold.open);
      });
    }

    view.bind(Bind.value(state.fontSize, refs.fontSize));
    view.bind(Bind.value(state.textFont, refs.textFont));
    view.bind(Bind.value(state.monoFont, refs.monoFont));
    view.bind(Bind.checked(state.showLineNumbers, refs.lineNumbers));
    view.bind(Bind.checked(state.useMonospace, refs.monospace));
    view.bind(Bind.checked(state.enableWideMode, refs.wide));
    view.bind(Bind.checked(state.showTooltips, refs.tooltips));
    view.bind(Bind.checked(state.showWordCount, refs.wordCount));
    view.bind(Bind.checked(state.focusMode, refs.focusMode));

    for (const [slot, fontName] of /** @type {const} */ ([
      [FontSlot.TEXT, state.customTextFontName],
      [FontSlot.MONO, state.customMonoFontName],
    ])) {
      const fileInput = Dom.query(`#file-${slot}-font`, HTMLInputElement, refs.overlay);
      const customOption = Dom.query(
        `#option-${slot}-custom`,
        HTMLOptionElement,
        refs.overlay,
      );
      const removeButton = Dom.query(
        `#btn-remove-${slot}-font`,
        HTMLButtonElement,
        refs.overlay,
      );

      view.bind(
        Bind.variant(
          fontName,
          Dom.query(`#${slot}-font-action`, HTMLDivElement, refs.overlay),
          function pickFontAction(fileName) {
            if (fileName === "") {
              return "upload";
            }
            return "clear";
          },
        ),
      );
      view.bind(
        Bind.text(fontName, customOption, function labelCustomOption(fileName) {
          if (fileName === "") {
            return "Custom";
          }
          return `Custom (${fileName})`;
        }),
      );
      view.bind(
        Bind.attribute(
          fontName,
          customOption,
          "disabled",
          function disableWithoutFont(fileName) {
            return fileName === "";
          },
        ),
      );
      view.bind(
        Bind.attribute(fontName, removeButton, "title", function titleRemove(fileName) {
          return `Remove ${fileName}`;
        }),
      );

      view.on(
        Dom.query(`#btn-upload-${slot}-font`, HTMLButtonElement, refs.overlay),
        "click",
        function chooseFontFile() {
          fileInput.click();
        },
      );

      view.on(fileInput, "change", async function uploadFont() {
        if (fileInput.files === null) return;
        const file = fileInput.files.item(0);
        if (file === null) return;
        refs.fontError.textContent = "";
        try {
          await saveCustomFont(slot, file);
          setCustomFont(slot, file.name);
        } catch (error) {
          showError(refs.fontError, error);
        } finally {
          fileInput.value = "";
        }
      });

      view.on(removeButton, "click", async function removeFont() {
        refs.fontError.textContent = "";
        try {
          await removeCustomFont(slot);
          setCustomFont(slot, "");
        } catch (error) {
          showError(refs.fontError, error);
        }
      });
    }

    for (const field of DiyField.values) {
      const leaf = state[DiyStateKeys[field]];
      const picker = Dom.query(`#diy-${field}-picker`, HTMLInputElement, refs.overlay);
      const hexInput = Dom.query(`#diy-${field}-hex`, HTMLInputElement, refs.overlay);

      view.on(picker, "input", function pickDiyColor() {
        leaf.update(picker.value);
        state.theme.update(Theme.DIY);
      });

      view.on(hexInput, "change", function typeDiyColor() {
        const hexMatch = hexInput.value
          .trim()
          .toLowerCase()
          .match(/^#?([0-9a-f]{6})$/);
        if (hexMatch === null) {
          refs.diyError.textContent = `Invalid hex color: ${hexInput.value}`;
          return;
        }
        refs.diyError.textContent = "";
        leaf.update(`#${hexMatch[1]}`);
        state.theme.update(Theme.DIY);
      });
    }
  },
});

export { SettingsView, setCustomFont };
