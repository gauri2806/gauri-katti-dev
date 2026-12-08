
import { useState } from "react";
import {
    Download,
    FileText,
    FileCode,
    FileType,
    ChevronDown,
} from "lucide-react";
import type { Editor } from "@tiptap/react";

import { exportAsPDF } from "../utils/exportAsPDF";
import { exportAsDOCX } from "../utils/exportAsDOCX";
import { exportAsHTML, exportAsTXT } from "../utils/documentExport";

interface ExportMenuProps {
    editor: Editor;
    title: string;
}

function ExportMenu({ editor, title }: ExportMenuProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleExport = async (format: string) => {
        setIsOpen(false);

        switch (format) {
            case "pdf":
                exportAsPDF(editor, title);
                break;

            case "docx":
                await exportAsDOCX(editor, title);
                break;

            case "html":
                exportAsHTML(editor, title);
                break;

            case "txt":
                exportAsTXT(editor, title);
                break;
        }
    };

    const options = [
        { id: "pdf", label: "Export as PDF", icon: FileText },
        { id: "docx", label: "Export as DOCX", icon: FileType },
        { id: "html", label: "Export as HTML", icon: FileCode },
        { id: "txt", label: "Export as TXT", icon: FileText },
    ];

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-border)] hover:text-[var(--color-text-primary)]"
            >
                <Download size={15} />
                Export
                <ChevronDown
                    size={14}
                    className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-xl">
                    {options.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => handleExport(id)}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-border)] hover:text-[var(--color-text-primary)]"
                        >
                            <Icon size={15} />
                            {label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ExportMenu;
