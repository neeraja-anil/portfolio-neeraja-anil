import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Returns [ref, inView]; flips to true once the element first scrolls into view.
export const useInView = (threshold = 0.2) => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || !("IntersectionObserver" in window)) {
            setInView(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold]);

    return [ref, inView];
};

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}<>/=+*#";

// Resolves `text` left to right out of random glyphs while `active` is true.
export const useScramble = (text, active, duration = 700) => {
    const [output, setOutput] = useState(text);

    useEffect(() => {
        if (!active || prefersReducedMotion()) {
            setOutput(text);
            return;
        }
        let frame;
        const start = performance.now();
        const tick = now => {
            const progress = Math.min((now - start) / duration, 1);
            const settled = Math.floor(progress * text.length);
            setOutput(
                text
                    .split("")
                    .map((char, i) =>
                        i < settled || char === " " ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
                    )
                    .join("")
            );
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [text, active, duration]);

    return output;
};

// Eases a number from 0 to `target` once `active` is true.
export const useCountUp = (target, active, duration = 1600) => {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!active) return;
        if (prefersReducedMotion()) {
            setValue(target);
            return;
        }
        let frame;
        const start = performance.now();
        const tick = now => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setValue(Math.round(target * eased));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [target, active, duration]);

    return value;
};

// Feeds the pointer position into every `.spotlight` element as --mx / --my.
export const useSpotlight = () => {
    useEffect(() => {
        let frame = null;
        let last = null;
        const update = () => {
            frame = null;
            document.querySelectorAll(".spotlight").forEach(el => {
                const rect = el.getBoundingClientRect();
                el.style.setProperty("--mx", `${last.clientX - rect.left}px`);
                el.style.setProperty("--my", `${last.clientY - rect.top}px`);
            });
        };
        const onMove = e => {
            last = e;
            if (!frame) frame = requestAnimationFrame(update);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onMove);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);
};
