import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ContactModal } from "./ContactModal";
import { EMAIL, LINKEDIN_URL, SCHOLAR_URL, STANFORD_PROFILE_URL, UPDATED } from "../lib/contact";

const links = [
    { to: "/", label: "Home" },
    { to: "/research", label: "Research" },
    { to: "/policy", label: "Policy" },
    { to: "/industry", label: "Industry" },
    { to: "/education", label: "Teaching" },
    { to: "/presentations", label: "Talks" },
    { to: "/experience", label: "Experience" },
    { to: "/bio", label: "Bio" },
    { to: "/cv", label: "CV" },
];

const elsewhere = [
    { href: `mailto:${EMAIL}`, label: "Email" },
    { href: LINKEDIN_URL, label: "LinkedIn" },
    { href: SCHOLAR_URL, label: "Google Scholar" },
    { href: STANFORD_PROFILE_URL, label: "Stanford profile" },
    // Written by the build. The whole record on one page, for people and AI search.
    { href: "/llms-full.txt", label: "Plain-text version" },
];

const linkClass =
    "inline-flex min-h-11 min-w-11 items-center gap-1 text-base text-white/80 transition-colors hover:text-sand";

/** Site footer: an inset ink card with the contact call and section links. */
export const ContactSection: React.FC = () => {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);

    return (
        <>
            <footer className="px-3 pb-3 pt-20 md:px-5 md:pb-5 md:pt-32">
                <div className="on-ink grid gap-12 rounded-[28px] bg-gray-900 px-6 py-10 text-white md:grid-cols-[1fr_auto] md:px-10 md:py-12">
                    <div>
                        <h2 className="text-[clamp(2.75rem,1.6rem+4.6vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
                            Get in <span className="text-sand">touch.</span>
                        </h2>
                        <button
                            type="button"
                            onClick={() => setIsContactModalOpen(true)}
                            className="btn btn-sand mt-7"
                        >
                            Contact me
                        </button>
                        <p className="mt-10 text-[15px] text-white/70 md:mt-16">Updated {UPDATED}</p>
                    </div>

                    <div className="flex gap-14 md:gap-16">
                        <nav aria-label="Site sections">
                            <ul>
                                {links.map((link) => (
                                    <li key={link.to}>
                                        <Link to={link.to} className={linkClass}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <nav aria-label="Elsewhere">
                            <ul>
                                {elsewhere.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            {...(link.href.startsWith("http")
                                                ? { target: "_blank", rel: "noopener noreferrer" }
                                                : {})}
                                            className={linkClass}
                                        >
                                            {link.label}
                                            {link.href.startsWith("http") && (
                                                <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                                            )}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            </footer>

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
        </>
    );
};
