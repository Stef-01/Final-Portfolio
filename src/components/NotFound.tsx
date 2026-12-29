import { Link } from "react-router-dom";
import { PageShell } from "./PageShell";

export const NotFound = (): JSX.Element => (
    <PageShell title="Page not found">
        <div className="px-4 pb-10 pt-24 md:px-8 md:pt-36">
            <div className="mx-auto max-w-6xl">
                <h1 className="t-display font-bold text-gray-900">This page doesn't exist.</h1>
                <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-gray-700">
                    The link might be old, or there's a typo in the address.
                </p>
                <Link to="/" className="btn btn-ink mt-8">
                    Go to the homepage
                </Link>
            </div>
        </div>
    </PageShell>
);
