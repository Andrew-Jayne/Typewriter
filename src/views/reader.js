import { View } from "aspen";
import { parse } from "marked";
import { state } from "@/state.js";
import READER_HTML from "@/views/reader.html?raw";

export const ReaderView = View.define({
  html: READER_HTML,
  refs: { content: HTMLDivElement },
  setup(view) {
    const content = view.refs.content;
    content.style.fontSize = `${state.fontSize.value}px`;
    try {
      content.innerHTML = parse(state.editorText.value, {
        async: false,
        breaks: true,
        gfm: true,
      });
    } catch (error) {
      console.error(error);
      content.textContent = state.editorText.value;
    }
  },
});
