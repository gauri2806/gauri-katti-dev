import { useEditorState, type Editor } from "@tiptap/react";

interface FontSizePickerProps {
    editor: Editor;
}

const fontSizes = [
    "12px",
    "14px",
    "16px",
    "18px",
    "20px",
    "24px",
    "28px",
    "32px",
];

function FontSizePicker({ editor }: FontSizePickerProps) {
    const fontSize = useEditorState({
        editor,
        selector: ({ editor }) =>
            editor.getAttributes("textStyle").fontSize ?? "16px",
    });

    return (
        <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-text-muted)]">
                Size
            </span>

            <select
                value={fontSize}
                onChange={(event) => {
                    editor.chain()
                        .focus()
                        .setMark("textStyle", {
                            fontSize: event.target.value,
                        })
                        .run();
                }}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-xs text-[var(--color-text-primary)] outline-none"
            >
                {fontSizes.map((size) => (
                    <option key={size} value={size}>
                        {size}
                    </option>
                ))}
            </select>

            <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                    editor.chain()
                        .focus()
                        .setMark("textStyle", { fontSize: null })
                        .removeEmptyTextStyle()
                        .run()
                }
                className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
                Reset
            </button>
        </div>
    );
}

export default FontSizePicker;