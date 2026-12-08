
import type { Editor } from "@tiptap/react";

export function exportAsPDF(editor: Editor, title: string) {
    const content = editor.getHTML();

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to export your document.");
        return;
    }

    const safeTitle = title.replace(/[<>]/g, "");

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${safeTitle}</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 800px;
                    margin: 40px auto;
                    padding: 0 30px;
                    color: #222;
                    line-height: 1.7;
                }

                h1 {
                    font-size: 28px;
                    margin-bottom: 24px;
                }

                h2 {
                    font-size: 22px;
                }

                h3 {
                    font-size: 18px;
                }

                blockquote {
                    border-left: 3px solid #999;
                    padding-left: 16px;
                    color: #555;
                    margin-left: 0;
                }

                ul, ol {
                    padding-left: 28px;
                }

                img {
                    max-width: 100%;
                }

                @page {
                    size: A4;
                    margin: 20mm;
                }

                @media print {
                    body {
                        margin: 0;
                        padding: 0;
                    }
                }
            </style>
        </head>

        <body>
            <h1>${safeTitle}</h1>
            ${content}
        </body>
        </html>
    `);

    printWindow.document.close();

    printWindow.onload = () => {
        printWindow.focus();
        printWindow.print();
    };
}
