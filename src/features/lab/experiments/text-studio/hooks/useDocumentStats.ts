
import { useEditorState, type Editor } from "@tiptap/react";

interface DocumentStats {
    words: number;
    characters: number;
    paragraphs: number;
}

export function useDocumentStats(editor: Editor | null): DocumentStats {
    const stats = useEditorState({
        editor,
        selector: ({ editor }) => {
            const text = editor.getText();

            const words = text.trim()
                ? text.trim().split(/\s+/).length
                : 0;

            const characters = text.length;

            const paragraphs = editor.state.doc.content.content
                .filter((node) => node.type.name === "paragraph")
                .length;

            return {
                words,
                characters,
                paragraphs,
            };
        },
    });

    return stats ?? {
        words: 0,
        characters: 0,
        paragraphs: 0,
    };
}
