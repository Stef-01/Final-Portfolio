import React from "react";
import { motion } from "motion/react";
import { Linkedin, GraduationCap } from "lucide-react";
import { EASE_OUT } from "../lib/motion";
import { LINKEDIN_URL, SCHOLAR_URL } from "../lib/contact";

const socials = [
    {
        href: LINKEDIN_URL,
        label: "LinkedIn",
        icon: Linkedin,
    },
    {
        href: SCHOLAR_URL,
        label: "Google Scholar",
        icon: GraduationCap,
    },
];

interface FloatingSocialsProps {
    /** Tailwind classes appended to the wrapper — useful for repositioning
     *  on routes with other floating controls. */
    className?: string;
}

/**
 * Two round social icons in the bottom-right margin. Wide screens only: on
 * anything narrower they would sit on top of the text, and the footer has the
 * same links.
 */
export const FloatingSocials: React.FC<FloatingSocialsProps> = ({ className = "" }) => (
    <motion.nav
        aria-label="Social links"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6, ease: EASE_OUT }}
        className={`fixed bottom-6 right-6 z-30 hidden flex-col gap-2 xl:flex ${className}`}
    >
        {socials.map(({ href, label, icon: Icon }) => (
            <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-gray-700 transition-[scale,background-color,color] duration-200 hover:bg-gray-900 hover:text-white active:scale-[0.95]"
            >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
            </a>
        ))}
    </motion.nav>
);
