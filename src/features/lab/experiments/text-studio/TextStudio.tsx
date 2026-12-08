import EditorHeader from "./components/EditorHeader";
import EditorWorkspace from "./components/EditorWorkspace";

export default function TextStudio() {
    return (
        <main className="min-h-screen bg-[var(--color-bg)] px-6 py-12">
            <div className="mx-auto max-w-5xl">
                <EditorHeader />
                <EditorWorkspace />
            </div>
        </main>
    );
}