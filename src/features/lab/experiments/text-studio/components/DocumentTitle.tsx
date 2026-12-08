
import { useState } from "react";
import { Check, Pencil } from "lucide-react";

interface DocumentTitleProps {
    title: string;
    onTitleChange: (title: string) => void;
}

function DocumentTitle({ title, onTitleChange }: DocumentTitleProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftTitle, setDraftTitle] = useState(title);

    const handleSave = () => {
        const trimmedTitle = draftTitle.trim();

        if (trimmedTitle) {
            onTitleChange(trimmedTitle);
        } else {
            setDraftTitle(title);
        }

        setIsEditing(false);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            handleSave();
        }

        if (event.key === "Escape") {
            setDraftTitle(title);
            setIsEditing(false);
        }
    };

    return (
        <div className="flex items-center gap-3">
            {isEditing ? (
                <input
                    autoFocus
                    value={draftTitle}
                    onChange={(event) => setDraftTitle(event.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    aria-label="Document title"
                    className="w-full max-w-md border-b border-[var(--color-accent)] bg-transparent py-1 text-lg font-medium text-[var(--color-text-primary)] outline-none"
                />
            ) : (
                <>
                    <h2 className="text-lg font-medium text-[var(--color-text-primary)]">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={() => {
                            setDraftTitle(title);
                            setIsEditing(true);
                        }}
                        aria-label="Rename document"
                        title="Rename document"
                        className="rounded-md p-1.5 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-border)] hover:text-[var(--color-text-primary)]"
                    >
                        <Pencil size={14} />
                    </button>
                </>
            )}
        </div>
    );
}

export default DocumentTitle;
