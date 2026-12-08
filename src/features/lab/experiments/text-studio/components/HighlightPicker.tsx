import type { Editor } from "@tiptap/react";

interface HighlightPickerProps {
    editor: Editor;
}

const highlights = [
    "#854D0E",
    "#9F1239",
    "#166534",
    "#1E40AF",
    "#6B21A8",
];

function HighlightPicker({ editor }: HighlightPickerProps) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-text-muted)]">
                Highlight
            </span>

            {highlights.map((color) => (
                <button
                    key={color}
                    type="button"
                    title={`Highlight ${color}`}
                    aria-label={`Highlight ${color}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() =>
                        editor.chain().focus().setHighlight({ color }).run()
                    }
                    className="h-5 w-5 rounded border border-white/20 transition-transform hover:scale-110"
                    style={{ backgroundColor: color }}
                />
            ))}

            <button
                type="button"
                title="Remove highlight"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                    editor.chain().focus().unsetHighlight().run()
                }
                className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
                Reset
            </button>
        </div>
    );
}

export default HighlightPicker;