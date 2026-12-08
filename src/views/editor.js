import { View } from "aspen";
import { state } from "@/state.js";
import EDITOR_HTML from "@/views/editor.html?raw";

const EDITOR_WRITE_DELAY_MS = 200;
/** @type {HTMLTextAreaElement | null} */
let pendingTextarea = null;
/** @type {ReturnType<typeof setTimeout> | undefined} */
let pendingTimer;

function discardPendingEditorText() {
  clearTimeout(pendingTimer);
  pendingTextarea = null;
}

function flushEditorText() {
  const textarea = pendingTextarea;
  discardPendingEditorText();
  if (textarea === null) return;
  state.editorText.update(textarea.value);
}

const EditorView = View.define({
  html: EDITOR_HTML,
  refs: {
    wrap: HTMLDivElement,
    lineNumbers: HTMLDivElement,
    textarea: HTMLTextAreaElement,
  },
  setup(view) {
    const { lineNumbers, textarea } = view.refs;
    const fontSize = `${state.fontSize.value}px`;

    view.refs.wrap.classList.toggle("no-wrap", state.showLineNumbers.value);
    lineNumbers.hidden = state.showLineNumbers.value === false;
    lineNumbers.style.fontSize = fontSize;
    textarea.value = state.editorText.value;
    textarea.style.fontSize = fontSize;

    view.on(textarea, "input", function scheduleEditorText() {
      clearTimeout(pendingTimer);
      pendingTextarea = textarea;
      pendingTimer = setTimeout(flushEditorText, EDITOR_WRITE_DELAY_MS);
    });
    view.on(textarea, "scroll", function syncLineNumberScroll() {
      lineNumbers.scrollTop = textarea.scrollTop;
    });
  },
});

export { discardPendingEditorText, EditorView, flushEditorText };
