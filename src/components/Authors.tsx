const ME = "Thottunkal S.";

/** An author list with my name in bold, so my place in it is easy to see. */
export const Authors = ({ names }: { names: string }) => {
    const [before, after] = names.split(ME);
    if (after === undefined) return <>{names}</>;
    return (
        <>
            {before}
            <strong className="font-semibold text-gray-900">{ME}</strong>
            {after}
        </>
    );
};
