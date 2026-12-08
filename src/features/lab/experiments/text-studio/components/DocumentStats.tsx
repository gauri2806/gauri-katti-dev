
interface DocumentStatsProps {
    words: number;
    characters: number;
    paragraphs: number;
}

function DocumentStats({
    words,
    characters,
    paragraphs,
}: DocumentStatsProps) {
    return (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] text-[var(--color-text-muted)]">
            <span>
                <strong className="text-[var(--color-text-secondary)]">
                    {words}
                </strong>{" "}
                Words
            </span>

            <span>
                <strong className="text-[var(--color-text-secondary)]">
                    {characters}
                </strong>{" "}
                Characters
            </span>

            <span>
                <strong className="text-[var(--color-text-secondary)]">
                    {paragraphs}
                </strong>{" "}
                Paragraphs
            </span>
        </div>
    );
}

export default DocumentStats;
