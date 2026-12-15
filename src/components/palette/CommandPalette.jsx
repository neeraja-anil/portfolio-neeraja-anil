import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { scroller } from "react-scroll";
import toast from "react-hot-toast";
import { FiArrowRight, FiCopy, FiFileText, FiSearch } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { navLinks, scrollProps } from "../navbar/NavBar";
import { profile } from "../../data/resume";

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 200;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 14vh 16px 16px;
    background: rgba(5, 7, 12, 0.7);
    backdrop-filter: blur(6px);
    animation: overlayIn 0.15s ease;

    @keyframes overlayIn {
        from {
            opacity: 0;
        }
    }
`;

const Dialog = styled.div`
    width: 100%;
    max-width: 560px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(45, 212, 191, 0.08);
    overflow: hidden;
    animation: dialogIn 0.18s ease;

    @keyframes dialogIn {
        from {
            opacity: 0;
            transform: translateY(-8px) scale(0.98);
        }
    }
`;

const Search = styled.label`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 18px;
    border-bottom: 1px solid var(--border);
    color: var(--muted);

    input {
        flex: 1;
        border: none;
        outline: none;
        background: transparent;
        color: var(--text);
        font-family: inherit;
        font-size: 16px;
    }

    kbd {
        font-family: var(--font-mono);
        font-size: 11px;
        padding: 2px 6px;
        border: 1px solid var(--border);
        border-radius: 4px;
    }
`;

const Results = styled.ul`
    list-style: none;
    max-height: 340px;
    overflow-y: auto;
    padding: 8px;
`;

const Option = styled.li`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 12px;
    border-radius: 8px;
    font-size: 14.5px;
    cursor: pointer;
    background: ${props => (props.$active ? "var(--accent-soft)" : "transparent")};
    color: ${props => (props.$active ? "var(--accent-strong)" : "var(--text)")};

    svg {
        color: ${props => (props.$active ? "var(--accent)" : "var(--muted)")};
        flex-shrink: 0;
    }

    small {
        margin-left: auto;
        font-family: var(--font-mono);
        font-size: 11px;
        color: var(--muted);
    }
`;

const Empty = styled.p`
    padding: 20px;
    text-align: center;
    color: var(--muted);
    font-size: 14px;
`;

const openTab = url => window.open(url, "_blank", "noopener");

const ACTIONS = [
    ...navLinks.map(link => ({
        label: `Go to ${link.label}`,
        hint: "section",
        icon: <FiArrowRight />,
        run: () => scroller.scrollTo(link.to, scrollProps),
    })),
    {
        label: "Copy email address",
        hint: profile.email,
        icon: <FiCopy />,
        run: () =>
            navigator.clipboard
                .writeText(profile.email)
                .then(() => toast.success("Email copied"))
                .catch(() => (window.location.href = `mailto:${profile.email}`)),
    },
    { label: "Open resume (PDF)", hint: "link", icon: <FiFileText />, run: () => openTab(profile.resume) },
    { label: "Open GitHub", hint: "link", icon: <SiGithub />, run: () => openTab(profile.github) },
    { label: "Open LinkedIn", hint: "link", icon: <FaLinkedin />, run: () => openTab(profile.linkedin) },
];

const CommandPalette = ({ open, onClose }) => {
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const inputRef = useRef(null);

    // Word-prefix matches ("res" → "Open resume") rank above substring matches.
    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        const prefix = ACTIONS.filter(a => a.label.toLowerCase().split(/\s+/).some(w => w.startsWith(q)));
        const rest = ACTIONS.filter(a => !prefix.includes(a) && a.label.toLowerCase().includes(q));
        return [...prefix, ...rest];
    }, [query]);

    useEffect(() => {
        if (!open) return;
        setQuery("");
        setActive(0);
        const timer = setTimeout(() => inputRef.current?.focus(), 0);
        return () => clearTimeout(timer);
    }, [open]);

    useEffect(() => setActive(0), [query]);

    if (!open) return null;

    const choose = action => {
        onClose();
        action.run();
    };

    const onKeyDown = e => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive(i => Math.min(i + 1, results.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive(i => Math.max(i - 1, 0));
        } else if (e.key === "Enter" && results[active]) {
            choose(results[active]);
        } else if (e.key === "Escape") {
            onClose();
        }
    };

    return (
        <Overlay onMouseDown={onClose}>
            <Dialog role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={e => e.stopPropagation()}>
                <Search>
                    <FiSearch />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onKeyDown={onKeyDown}
                        placeholder="Jump to a section or run an action…"
                        aria-label="Search commands"
                    />
                    <kbd>esc</kbd>
                </Search>
                <Results role="listbox">
                    {results.map((action, i) => (
                        <Option
                            key={action.label}
                            role="option"
                            aria-selected={i === active}
                            $active={i === active}
                            onMouseEnter={() => setActive(i)}
                            onClick={() => choose(action)}
                        >
                            {action.icon}
                            {action.label}
                            <small>{action.hint}</small>
                        </Option>
                    ))}
                    {results.length === 0 && <Empty>No matches. Try “contact” or “resume”.</Empty>}
                </Results>
            </Dialog>
        </Overlay>
    );
};

export default CommandPalette;
