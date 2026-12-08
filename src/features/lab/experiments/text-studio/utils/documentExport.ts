
import type { Editor } from "@tiptap/react";

function escapeHTML(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character] ?? character);
}

function downloadFile(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}

function getSafeFilename(title: string) {
    return (
        title
            .trim()
            .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
            .replace(/\s+/g, "-")
            .slice(0, 100) || "document"
    );
}

export function exportAsHTML(editor: Editor, title: string) {
    const html = editor.getHTML();

    const fullHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHTML(title)}</title>
</head>
<body>
    <h1>${escapeHTML(title)}</h1>
    ${html}
</body>
</html>`;

    downloadFile(
        fullHTML,
        `${getSafeFilename(title)}.html`,
        "text/html;charset=utf-8"
    );
}

export function exportAsTXT(editor: Editor, title: string) {
    const text = editor.getText();

    downloadFile(
        text,
        `${getSafeFilename(title)}.txt`,
        "text/plain;charset=utf-8"
    );
}
