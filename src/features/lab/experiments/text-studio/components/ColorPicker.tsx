import type { Editor } from "@tiptap/react";

interface ColorPickerProps {
    editor: Editor;
}

const colors = [
    "#F87171",
    "#FB923C",
    "#FACC15",
    "#4ADE80",
    "#2DD4BF",
    "#60A5FA",
    "#A78BFA",
    "#F472B6",
    "#E5E7EB",
];

function ColorPicker({ editor }: ColorPickerProps) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-text-muted)]">
                Text
            </span>

            {colors.map((color) => (
                <button
                    key={color}
                    type="button"
                    title={`Text color ${color}`}
                    aria-label={`Text color ${color}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() =>
                        editor.chain().focus().setColor(color).run()
                    }
                    className="h-5 w-5 rounded-full border border-white/20 transition-transform hover:scale-110"
                    style={{ backgroundColor: color }}
                />
            ))}

            <button
                type="button"
                title="Remove text color"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                    editor.chain().focus().unsetColor().run()
                }
                className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            >
                Reset
            </button>
        </div>
    );
}

export default ColorPicker;