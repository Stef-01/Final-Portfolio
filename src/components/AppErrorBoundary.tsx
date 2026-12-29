import React from "react";

interface AppErrorBoundaryProps {
    children: React.ReactNode;
}

interface AppErrorBoundaryState {
    hasError: boolean;
}

export class AppErrorBoundary extends React.Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
    constructor(props: AppErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(): AppErrorBoundaryState {
        return { hasError: true };
    }

    componentDidCatch(error: Error) {
        if (import.meta.env.DEV) {
            console.error("Portfolio render failure:", error);
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <main className="grid min-h-[100svh] content-center bg-paper px-6 py-16 md:px-10">
                    <div className="mx-auto w-full max-w-3xl">
                        <h1 className="t-display font-bold text-gray-900">This page didn't load.</h1>
                        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-gray-700">
                            Something went wrong. Reloading usually fixes it. If it doesn't, the rest of the site should still work.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-2.5">
                            <button type="button" onClick={() => window.location.reload()} className="btn btn-ink">
                                Reload the page
                            </button>
                            {/* A full page load, so a broken script or missing file gets fetched again. */}
                            <a href="/" className="btn btn-white">
                                Go to the homepage
                            </a>
                        </div>
                    </div>
                </main>
            );
        }

        return this.props.children;
    }
}
