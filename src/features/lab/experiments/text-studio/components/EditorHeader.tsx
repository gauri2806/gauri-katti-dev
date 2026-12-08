
function EditorHeader() {
    return (
        <header className="mb-12">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Your Creative Space
            </p>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                Text Studio
            </h1>

            <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
                A quiet space for your thoughts.
            </p>
        </header>
    );
}

export default EditorHeader;
