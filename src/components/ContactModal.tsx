import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, Copy, FileText, Linkedin, Mail, X } from "lucide-react";
import { Link } from "react-router-dom";
import { EMAIL, LINKEDIN_URL } from "../lib/contact";

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Contact dialog. It uses the browser's own <dialog>, which sits above
 * everything on the page, keeps focus inside, and closes on Escape. Focus goes
 * back to the button that opened it.
 */
export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!isOpen || !dialog) return;

        // Hiding the scrollbar would shift the page sideways, so its width is
        // held open while the dialog is up.
        const root = document.documentElement;
        const opener = document.activeElement;
        const gap = window.innerWidth - root.clientWidth;
        root.style.overflow = "hidden";
        root.style.paddingRight = gap ? `${gap}px` : "";
        dialog.showModal();

        return () => {
            dialog.close();
            root.style.overflow = "";
            root.style.paddingRight = "";
            if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
        };
    }, [isOpen]);

    useEffect(() => {
        if (copyState === "idle") return;
        const timer = window.setTimeout(() => setCopyState("idle"), 2500);
        return () => window.clearTimeout(timer);
    }, [copyState]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopyState("copied");
        } catch {
            setCopyState("failed");
        }
    };

    if (!isOpen) return null;

    return createPortal(
        <dialog
            ref={dialogRef}
            aria-labelledby="contact-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === dialogRef.current) onClose();
            }}
            className="contact-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(30rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-[28px] bg-white p-0 text-gray-900"
        >
            <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                    <h2 id="contact-title" className="t-h2 font-bold">
                        Get in <span className="text-oxblood">touch.</span>
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper transition-colors hover:bg-sand"
                        aria-label="Close"
                    >
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>

                <p className="mt-4 text-gray-600">Email is the best way to reach me, about research, a startup, or a talk.</p>
                <p className="mt-1 break-all text-lg font-semibold">{EMAIL}</p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                    <a href={`mailto:${EMAIL}`} className="btn btn-ink">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Write an email
                    </a>
                    <button type="button" onClick={copyEmail} className="btn btn-paper">
                        {copyState === "copied" ? (
                            <Check className="h-4 w-4 text-oxblood" aria-hidden="true" />
                        ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        {copyState === "copied" ? "Copied" : "Copy the address"}
                    </button>
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                        LinkedIn
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link to="/cv" onClick={onClose} className="btn btn-paper">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        My CV
                    </Link>
                </div>
                <p role="status" className="mt-3 text-sm text-gray-600 empty:hidden">
                    {copyState === "failed" && "Your browser blocked copying. Select the address above and copy it from there."}
                </p>
            </div>
        </dialog>,
        document.body,
    );
};
