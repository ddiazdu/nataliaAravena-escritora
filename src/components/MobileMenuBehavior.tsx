import { useEffect } from "react";

export default function MobileMenuBehavior() {
    useEffect(() => {
        const menu = document.getElementById("mobileMenu");
        const btn = document.getElementById("menuBtn");
        const close = document.getElementById("menuClose");
        const overlay = menu?.querySelector('[data-el="overlay"]') as HTMLElement | null;
        const panel = menu?.querySelector('[data-el="panel"]') as HTMLElement | null;

        if (!menu || !btn || !panel) return;

        const setOpen = (v: boolean) => {
            menu.setAttribute("data-open", v ? "true" : "false");
            document.body.style.overflow = v ? "hidden" : "";
            btn.setAttribute("aria-expanded", v ? "true" : "false");
            if (v) panel.focus();
        };

        const onOpen = () => setOpen(true);
        const onClose = () => setOpen(false);

        btn.addEventListener("click", onOpen);
        close?.addEventListener("click", onClose);
        overlay?.addEventListener("click", onClose);

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);

        // cierre al navegar
        const onNav = (e: Event) => {
            const target = e.target as HTMLElement;
            if (target.tagName === "A") onClose();
        };
        menu.addEventListener("click", onNav);

        return () => {
            btn.removeEventListener("click", onOpen);
            close?.removeEventListener("click", onClose);
            overlay?.removeEventListener("click", onClose);
            window.removeEventListener("keydown", onKey);
            menu.removeEventListener("click", onNav);
        };
    }, []);

    return null;
}
