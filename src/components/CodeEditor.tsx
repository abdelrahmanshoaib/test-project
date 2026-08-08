"use client";

import { useEffect, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { EditorState } from "@codemirror/state";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import Icon from "./Icon";

export type CodeTabs = {
  html: string;
  css: string;
  js: string;
};

export type TabKey = keyof CodeTabs;

const tabs: { key: TabKey; label: string; glyph: string; glyphClass: string }[] = [
  { key: "html", label: "index.html", glyph: "</>", glyphClass: "text-orange-400 font-bold" },
  { key: "css", label: "style.css", glyph: "#", glyphClass: "text-blue-400 font-bold" },
  { key: "js", label: "script.js", glyph: "JS", glyphClass: "text-yellow-400 font-bold" },
];

const languages: Record<TabKey, () => ReturnType<typeof html>> = {
  html,
  css,
  js: javascript,
};

type CodeEditorProps = {
  value: CodeTabs;
  onChange: (value: CodeTabs) => void;
};

export default function CodeEditor({ value, onChange }: CodeEditorProps) {
  const [tab, setTab] = useState<TabKey>("html");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const valueRef = useRef(value);

  // Keep ref in sync outside of render.
  useEffect(() => {
    valueRef.current = value;
  });

  // (Re)create the editor whenever the active tab changes.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const view = new EditorView({
      state: EditorState.create({
        doc: valueRef.current[tab],
        extensions: [
          basicSetup,
          oneDark,
          languages[tab](),
          EditorView.lineWrapping,
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              const next = { ...valueRef.current };
              next[tab] = update.state.doc.toString();
              valueRef.current = next;
              onChange(next);
            }
          }),
        ],
      }),
      parent: container,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  // Sync external value changes (e.g. loading from server) without clobbering typing.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value[tab]) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value[tab] },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div className="bg-[#1e1e1e] rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/20 flex flex-col overflow-hidden">
      <div className="flex justify-between items-center bg-[#252526] px-4 py-3 border-b border-[#333]">
        <div>
          <h2 className="text-title-md text-white">كود التطبيق</h2>
          <p className="text-sm text-gray-400">ألصق كود HTML/CSS/JavaScript الخاص بالتطبيق.</p>
        </div>
        <div className="flex gap-2">
          <button
            className="p-1.5 text-gray-400 hover:text-white hover:bg-[#333] rounded transition-colors"
            title="نسخ"
            onClick={() => {
              navigator.clipboard.writeText(
                `${valueRef.current.html}\n\n${valueRef.current.css}\n\n${valueRef.current.js}`
              );
            }}
          >
            <Icon name="content_copy" className="text-[20px]" />
          </button>
        </div>
      </div>

      <div className="flex bg-[#1e1e1e] border-b border-[#333]">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-code cursor-pointer flex items-center gap-2 transition-colors ${
              tab === t.key
                ? "bg-[#1e1e1e] border-t-2 border-primary-fixed text-[#e0e3e5]"
                : "bg-[#2d2d2d] text-gray-400 hover:bg-[#252526]"
            }`}
          >
            <span className={t.glyphClass}>{t.glyph}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        className="min-h-[420px] max-h-[70vh] overflow-auto bg-[#282c34] font-code text-code-snippet"
      />
    </div>
  );
}
