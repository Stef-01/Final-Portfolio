/** Topic chips. White on the paper page, paper on a white card. */
export const Tags = ({
    tags,
    onCard = false,
    className = "",
}: {
    tags: readonly string[];
    onCard?: boolean;
    className?: string;
}) =>
    tags.length > 0 ? (
        <ul className={`flex flex-wrap gap-2 ${className}`}>
            {tags.map((tag) => (
                <li
                    key={tag}
                    className={`rounded-full px-3 py-1 text-sm font-medium text-gray-700 ${onCard ? "bg-paper" : "bg-white"}`}
                >
                    {tag}
                </li>
            ))}
        </ul>
    ) : null;
