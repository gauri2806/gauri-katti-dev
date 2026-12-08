import type { Editor } from "@tiptap/react";
import {
    AlignLeft,
    AlignCenter,
    AlignRight,
    AlignJustify,
} from "lucide-react";

interface TextAlignmentProps {
    editor: Editor;
}

const alignments = [
    { value: "left", label: "Align left", Icon: AlignLeft },
    { value: "center", label: "Align center", Icon: AlignCenter },
    { value: "right", label: "Align right", Icon: AlignRight },
    { value: "justify", label: "Justify", Icon: AlignJustify },
] as const;

function TextAlignment({ editor }: TextAlignmentProps) {
    return (
        <div className="flex items-center gap-1">
            {alignments.map(({ value, label, Icon }) => (
                <button
                    key={value}
                    type="button"
                    title={label}
                    aria-label={label}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                        const success = editor.chain()
                            .focus()
                            .setTextAlign(value)
                            .run();

                        console.log("Alignment applied:", value, success);
                    }}
                    className={`rounded-lg p-2 transition-colors ${editor.isActive({ textAlign: value })
                            ? "bg-[var(--color-accent)]/15 text-[var(--color-accent)]"
                            : "text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
                        }`}
                >
                    <Icon size={16} />
                </button>
            ))}
        </div>
    );
}

export default TextAlignment;