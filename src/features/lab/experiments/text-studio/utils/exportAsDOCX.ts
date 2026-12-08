
import type { Editor } from "@tiptap/react";

function getSafeFilename(title: string) {
    return (
        title
            .trim()
            .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
            .replace(/\s+/g, "-")
            .slice(0, 100) || "document"
    );
}

function escapeHTML(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character] ?? character);
}

export async function exportAsDOCX(editor: Editor, title: string) {
    try {
        // Make Node's `global` reference available in the browser.
        const runtime = globalThis as typeof globalThis & {
            global?: typeof globalThis;
        };

        runtime.global ??= globalThis;

        const { default: HTMLtoDOCX } = await import("@turbodocx/html-to-docx");

        const content = editor.getHTML();

        const htmlDocument = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <title>${escapeHTML(title)}</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        font-size: 11pt;
                        color: #222222;
                        line-height: 1.6;
                    }

                    h1 { font-size: 24pt; }
                    h2 { font-size: 20pt; }
                    h3 { font-size: 16pt; }

                    blockquote {
                        border-left: 3px solid #999999;
                        padding-left: 16px;
                        color: #555555;
                    }

                    ul, ol {
                        padding-left: 28px;
                    }
                </style>
            </head>

            <body>
                <h1>${escapeHTML(title)}</h1>
                ${content}
            </body>
            </html>
        `;

        const blob = await HTMLtoDOCX(htmlDocument, undefined, {
            title,
            creator: "Text Studio",
            browserLayout: true,
        });

        const url = URL.createObjectURL(blob as Blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `${getSafeFilename(title)}.docx`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Release the temporary URL after the download starts.
        setTimeout(() => URL.revokeObjectURL(url), 0);

    } catch (error) {
        console.error("DOCX export failed:", error);
        alert("Unable to export your document. Please try again.");
    }
}
