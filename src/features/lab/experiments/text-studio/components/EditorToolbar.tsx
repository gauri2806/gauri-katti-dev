import { useEditorState, type Editor } from "@tiptap/react";
import {
    Bold,
    Italic,
    Underline as UnderlineIcon,
    Strikethrough,
    Heading1,
    Heading2,
    Heading3,
    Pilcrow,
    List,
    ListOrdered,
    Quote,
    Undo2,
    Redo2,
} from "lucide-react";

import ColorPicker from "./ColorPicker";
import HighlightPicker from "./HighlightPicker";
import FontSizePicker from "./FontSizePicker";
import TextAlignment from "./TextAlignment";

interface EditorToolbarProps {
    editor: Editor;
}

function EditorToolbar({ editor }: EditorToolbarProps) {
    const editorState = useEditorState({
        editor,
        selector: ({ editor }) => ({
            canUndo: editor.can().undo(),
            canRedo: editor.can().redo(),
        }),
    });
    const buttonClass = (active: boolean) =>
        `rounded-lg p-2 transition-colors ${active
            ? "bg-[var(--color-accent)]/15 text-[var(--color-accent)]"
            : "text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] hover:text-[var(--color-text-primary)]"
        }`;

    return (
        <div className="flex flex-wrap items-center gap-1 border-b border-[var(--color-border)] pb-4">

            <button
                type="button"
                title="Bold"
                aria-label="Bold"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={buttonClass(editor.isActive("bold"))}
            >
                <Bold size={16} />
            </button>

            <button
                type="button"
                title="Italic"
                aria-label="Italic"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={buttonClass(editor.isActive("italic"))}
            >
                <Italic size={16} />
            </button>

            <button
                type="button"
                title="Underline"
                aria-label="Underline"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                className={buttonClass(editor.isActive("underline"))}
            >
                <UnderlineIcon size={16} />
            </button>

            <button
                type="button"
                title="Strikethrough"
                aria-label="Strikethrough"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={buttonClass(editor.isActive("strike"))}
            >
                <Strikethrough size={16} />
            </button>

            <div className="mx-2 h-6 w-px bg-[var(--color-border)]" />

            <button
                type="button"
                title="Paragraph"
                aria-label="Paragraph"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().setParagraph().run()}
                className={buttonClass(editor.isActive("paragraph"))}
            >
                <Pilcrow size={16} />
            </button>

            <button
                type="button"
                title="Heading 1"
                aria-label="Heading 1"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 1 }).run()
                }
                className={buttonClass(editor.isActive("heading", { level: 1 }))}
            >
                <Heading1 size={16} />
            </button>

            <button
                type="button"
                title="Heading 2"
                aria-label="Heading 2"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 2 }).run()
                }
                className={buttonClass(editor.isActive("heading", { level: 2 }))}
            >
                <Heading2 size={16} />
            </button>

            <button
                type="button"
                title="Heading 3"
                aria-label="Heading 3"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 3 }).run()
                }
                className={buttonClass(editor.isActive("heading", { level: 3 }))}
            >
                <Heading3 size={16} />
            </button>

            <div className="mx-2 h-6 w-px bg-[var(--color-border)]" />

            <button
                type="button"
                title="Bullet list"
                aria-label="Bullet list"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={buttonClass(editor.isActive("bulletList"))}
            >
                <List size={16} />
            </button>

            <button
                type="button"
                title="Numbered list"
                aria-label="Numbered list"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={buttonClass(editor.isActive("orderedList"))}
            >
                <ListOrdered size={16} />
            </button>

            <button
                type="button"
                title="Blockquote"
                aria-label="Blockquote"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={buttonClass(editor.isActive("blockquote"))}
            >
                <Quote size={16} />
            </button>

            <div className="mx-2 h-6 w-px bg-[var(--color-border)]" />

            <button
                type="button"
                title="Undo"
                aria-label="Undo"
                disabled={!editorState.canUndo}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().undo().run()}
                className={`${buttonClass(false)} disabled:opacity-30 disabled:cursor-not-allowed`}
            >
                <Undo2 size={16} />
            </button>

            <button
                type="button"
                title="Redo"
                aria-label="Redo"
                disabled={!editorState.canRedo}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor.chain().focus().redo().run()}
                className={`${buttonClass(false)} disabled:opacity-30 disabled:cursor-not-allowed`}
            >
                <Redo2 size={16} />
            </button>

            <div className="w-full border-t border-[var(--color-border)] pt-4 mt-3 flex flex-wrap items-center gap-6">
                <ColorPicker editor={editor} />
                <HighlightPicker editor={editor} />
                <FontSizePicker editor={editor} />
                <TextAlignment editor={editor} />
            </div>

        </div>
    );
}

export default EditorToolbar;