
import { EditorContent, type Editor } from "@tiptap/react";

import FloatingToolbar from "./FloatingToolbar";
import EditorToolbar from "./EditorToolbar";

interface RichTextEditorProps {
    editor: Editor;
}

function RichTextEditor({ editor }: RichTextEditorProps) {
    return (
        <div>
            <EditorToolbar editor={editor} />

            <div className="pt-8">
                <FloatingToolbar editor={editor} />
                <EditorContent editor={editor} />
            </div>
        </div>
    );
}

export default RichTextEditor;
