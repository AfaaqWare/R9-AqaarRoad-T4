
import type {
    LegalDocumentBadgeProps,
    PrivacyContentLinkProps,
} from "@/modules/guest/types/privacy.types";

// Legal Document Badge
export function PrivacyTopSectionAtoms({
                                           children,
                                       }: LegalDocumentBadgeProps) {
    return (
        <span
            className="
                inline-flex items-center justify-center
                whitespace-nowrap
                rounded-full
                border ds-border-gold-dark-active
                px-4 py-2
                text-xs font-bold
                ds-text-gold-dark
                font-sans
                backdrop-blur-lg
                transition-all duration-500
            "
        >
            {children}
        </span>
    );
}

// Privacy Document Content Link
export function PrivacyContentLink({
                                       children,
                                       href,
                                   }: PrivacyContentLinkProps) {
    return (
        <a
            href={href}
            className="
                flex
                rounded-[10px]
                border ds-border-privacy
                ds-bg-privacy-card
                ps-1 -1 py-3

                text-right
                text-sm font-medium
                ds-text-blue-dark
                transition-colors duration-300
                hover:ds-bg-primary-300
            "
        >
            {children}
        </a>
    );
}
