import { useEffect } from "react";

export default function HeaderBehavior() {
    useEffect(() => {
        const header = document.getElementById("siteHeader");
        if (!header) return;

        const onScroll = () => {
            if (window.scrollY > 8) {
                header.classList.add(
                    "backdrop-blur",
                    "bg-[#0f0e0fee]",
                    "shadow-[0_1px_0_0_rgba(255,255,255,0.08)]"
                );
            } else {
                header.classList.remove(
                    "backdrop-blur",
                    "bg-[#0f0e0fee]",
                    "shadow-[0_1px_0_0_rgba(255,255,255,0.08)]"
                );
            }
        };

        onScroll(); // estado inicial
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return null;
}
