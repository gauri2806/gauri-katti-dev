
import { useState } from "react";
import { useEditor } from "@tiptap/react";

import { editorExtensions } from "../extensions/editorExtensions";
import { loadDocument } from "../utils/documentStorage";

import RichTextEditor from "./RichTextEditor";
import DocumentTitle from "./DocumentTitle";
import DocumentStats from "./DocumentStats";

import { useDocumentStats } from "../hooks/useDocumentStats";
import { useAutoSave } from "../hooks/useAutoSave";
import ExportMenu from "./ExportMenu";

function EditorWorkspace() {
    // Load the previously saved document once.
    const [savedDocument] = useState(() => loadDocument());

    const [title, setTitle] = useState(
        savedDocument?.title ?? "Untitled document"
    );

    const editor = useEditor({
        extensions: editorExtensions,

        // Restore saved JSON, or start with an empty editor.
        content: savedDocument?.content ?? "",

        editorProps: {
            attributes: {
                class: "text-studio-editor min-h-[420px] outline-none text-sm leading-7 text-[var(--color-text-primary)]",
            },
        },
    });

    const stats = useDocumentStats(editor);

    const { lastSaved, isSaving } = useAutoSave({
        editor,
        title,
    });

    if (!editor) return null;

    return (
        <section className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">

            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] px-6 py-5">
                <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                        Document
                    </p>

                    <div className="mt-2">
                        <DocumentTitle
                            title={title}
                            onTitleChange={setTitle}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <ExportMenu editor={editor} title={title} />

                    <span className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] text-[var(--color-text-muted)]">
                        {isSaving
                            ? "Saving..."
                            : lastSaved
                                ? `Saved at ${new Date(lastSaved).toLocaleTimeString()}`
                                : "Not saved"}
                    </span>
                </div>
            </div>

            <div className="min-h-[500px] px-6 py-10 sm:px-10">
                <RichTextEditor editor={editor} />

                <div className="mt-8 border-t border-[var(--color-border)] pt-4">
                    <DocumentStats {...stats} />
                </div>
            </div>

        </section>
    );
}

export default EditorWorkspace;
