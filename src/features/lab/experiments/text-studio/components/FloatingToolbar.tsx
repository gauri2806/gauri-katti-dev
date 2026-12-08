import type { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import {
    Bold,
    Italic,
    Underline as UnderlineIcon,
    Strikethrough,
    Code,
} from "lucide-react";

interface FloatingToolbarProps {
    editor: Editor;
}

function FloatingToolbar({ editor }: FloatingToolbarProps) {
    const buttonClass = (active: boolean) =>
        `rounded-md p-2 transition-colors ${
            active
                ? "bg-[var(--color-accent)]/15 text-[var(--color-accent)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
        }`;

    return (
        <BubbleMenu
            editor={editor}
            options={{
                placement: "top",
            }}
            shouldShow={({ editor, state }) => {
                const { selection } = state;

                return (
                    !selection.empty &&
                    editor.isEditable &&
                    selection.from !== selection.to
                );
            }}
        >
            <div className="flex items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-xl">
                <button
                    type="button"
                    title="Bold"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={buttonClass(editor.isActive("bold"))}
                >
                    <Bold size={15} />
                </button>

                <button
                    type="button"
                    title="Italic"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={buttonClass(editor.isActive("italic"))}
                >
                    <Italic size={15} />
                </button>

                <button
                    type="button"
                    title="Underline"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    className={buttonClass(editor.isActive("underline"))}
                >
                    <UnderlineIcon size={15} />
                </button>

                <button
                    type="button"
                    title="Strikethrough"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={buttonClass(editor.isActive("strike"))}
                >
                    <Strikethrough size={15} />
                </button>

                <button
                    type="button"
                    title="Inline code"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => editor.chain().focus().toggleCode().run()}
                    className={buttonClass(editor.isActive("code"))}
                >
                    <Code size={15} />
                </button>
            </div>
        </BubbleMenu>
    );
}

export default FloatingToolbar;