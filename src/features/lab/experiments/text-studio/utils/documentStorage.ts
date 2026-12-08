
import type { JSONContent } from "@tiptap/react";

export interface SavedDocument {
    title: string;
    content: JSONContent;
    updatedAt: string;
}

const STORAGE_KEY = "text-studio-document";

export function saveDocument(document: SavedDocument): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(document));
    } catch (error) {
        console.error("Failed to save document:", error);
    }
}

export function loadDocument(): SavedDocument | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return null;

        return JSON.parse(saved) as SavedDocument;
    } catch (error) {
        console.error("Failed to load document:", error);
        return null;
    }
}
