
import { useEffect, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";

import { saveDocument } from "../utils/documentStorage";

interface UseAutoSaveProps {
    editor: Editor | null;
    title: string;
}

export function useAutoSave({ editor, title }: UseAutoSaveProps) {
    const [lastSaved, setLastSaved] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    const titleRef = useRef(title);

    useEffect(() => {
        titleRef.current = title;
    }, [title]);

    useEffect(() => {
        if (!editor) return;

        let timeout: ReturnType<typeof setTimeout>;

        const save = () => {
            setIsSaving(true);

            const updatedAt = new Date().toISOString();

            saveDocument({
                title: titleRef.current,
                content: editor.getJSON(),
                updatedAt,
            });

            setLastSaved(updatedAt);
            setIsSaving(false);
        };

        const scheduleSave = () => {
            setIsSaving(true);
            clearTimeout(timeout);
            timeout = setTimeout(save, 1000);
        };

        editor.on("update", scheduleSave);

        return () => {
            clearTimeout(timeout);
            editor.off("update", scheduleSave);
        };
    }, [editor]);

    useEffect(() => {
        if (!editor) return;

        setIsSaving(true);

        const timeout = setTimeout(() => {
            const updatedAt = new Date().toISOString();

            saveDocument({
                title,
                content: editor.getJSON(),
                updatedAt,
            });

            setLastSaved(updatedAt);
            setIsSaving(false);
        }, 1000);

        return () => clearTimeout(timeout);
    }, [editor, title]);

    return { lastSaved, isSaving };
}
