import React, { useEffect, useRef, useState } from "react";
import { scroller } from "react-scroll";
import { Body, Chip, Chips, Chrome, Entry, InputRow, Muted, Accent, Prompt, Window } from "./terminalStyle";
import { useInView } from "../common/effects";
import { education, experience, profile, skillGroups, skills, summary } from "../../data/resume";
import { scrollProps } from "../navbar/NavBar";

const PROMPT = "guest@neeraja:~$";
const SUGGESTED = ["whoami", "experience", "skills", "impact", "contact", "sudo hire-neeraja"];

const link = (href, label) => (
    <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
        {label}
    </a>
);

const COMMANDS = {
    help: () => (
        <>
            {[
                ["whoami", "who I am"],
                ["experience", "where I've worked"],
                ["skills", "what I work with"],
                ["impact", "numbers I've moved"],
                ["education", "where I studied"],
                ["contact", "how to reach me"],
                ["resume", "open my resume (PDF)"],
                ["clear", "clear the screen"],
            ].map(([cmd, desc]) => (
                <div key={cmd}>
                    <Accent>{cmd.padEnd(12, " ")}</Accent>
                    <Muted>{desc}</Muted>
                </div>
            ))}
            <div>
                <Muted>…and maybe a hidden one or two.</Muted>
            </div>
        </>
    ),
    whoami: () => (
        <>
            <div>
                <Accent>{profile.name}</Accent> — {profile.role} @ {profile.company}
            </div>
            <div>
                <Muted>{profile.focus} · {profile.location}</Muted>
            </div>
            <div>Java 17 · Spring Boot · Apache Kafka · Oracle · React</div>
            <div>
                <Accent>status:</Accent> open to new backend roles
            </div>
        </>
    ),
    about: () => summary.map(p => <div key={p}>{p}</div>),
    experience: () =>
        experience.map(job => (
            <div key={job.company}>
                <Accent>{job.period.padEnd(20, " ")}</Accent>
                {job.role} · {job.company}
            </div>
        )),
    skills: () =>
        skillGroups.map(group => (
            <div key={group}>
                <Accent>{(group + ":").padEnd(20, " ")}</Accent>
                {skills
                    .filter(s => s.group === group)
                    .map(s => s.name)
                    .join(", ")}
            </div>
        )),
    impact: () =>
        experience[0].impact.map(m => (
            <div key={m.label}>
                <Accent>
                    {(m.count ? `${m.count.toLocaleString("en-US")}${m.suffix}` : `${m.from} → ${m.to}`).padEnd(14, " ")}
                </Accent>
                {m.label}
            </div>
        )),
    education: () => (
        <div>
            {education.degree} · {education.school} <Muted>({education.period})</Muted>
        </div>
    ),
    contact: () => (
        <>
            <div>email     {link(`mailto:${profile.email}`, profile.email)}</div>
            <div>linkedin  {link(profile.linkedin, "in/neeraja-anilkumar")}</div>
            <div>github    {link(profile.github, "neeraja-anil")}</div>
        </>
    ),
    resume: () => {
        window.open(profile.resume, "_blank", "noopener");
        return <Muted>Opening resume in a new tab…</Muted>;
    },
    ls: () => <div>about.txt  experience/  skills/  resume.pdf</div>,
    "cat about.txt": () => COMMANDS.about(),
    "sudo hire-neeraja": () => {
        setTimeout(() => scroller.scrollTo("contact", scrollProps), 1400);
        return (
            <>
                <div>
                    <Muted>[sudo] password for recruiter: ••••••••</Muted>
                </div>
                <Accent>✔ Access granted. Taking you to the contact form…</Accent>
            </>
        );
    },
    "rm -rf /": () => <Muted>Nice try. This system has DC/DR. 🙂</Muted>,
};

const run = input => {
    const cmd = input.trim().replace(/\s+/g, " ");
    if (!cmd) return null;
    const handler = COMMANDS[cmd.toLowerCase()];
    if (handler) return handler();
    if (cmd.startsWith("sudo")) return <Muted>{profile.name} isn't in the sudoers file. Try: sudo hire-neeraja</Muted>;
    return (
        <Muted>
            zsh: command not found: {cmd.split(" ")[0]}. Type <Accent>help</Accent>.
        </Muted>
    );
};

const Terminal = () => {
    const [entries, setEntries] = useState([]);
    const [input, setInput] = useState("");
    const [history, setHistory] = useState([]);
    const [cursor, setCursor] = useState(-1);
    const [rootRef, inView] = useInView(0.4);
    const bodyRef = useRef(null);
    const inputRef = useRef(null);
    const executeRef = useRef(null);

    const execute = cmd => {
        if (cmd.trim() === "clear") {
            setEntries([]);
        } else {
            setEntries(list => [...list, { id: Date.now() + Math.random(), cmd, output: run(cmd) }]);
        }
        if (cmd.trim()) setHistory(h => [cmd, ...h]);
        setCursor(-1);
        setInput("");
    };
    executeRef.current = execute;

    // Type out `whoami` the first time the terminal is seen.
    useEffect(() => {
        if (!inView) return;
        const cmd = "whoami";
        let i = 0;
        let timer;
        const type = () => {
            i += 1;
            setInput(cmd.slice(0, i));
            if (i < cmd.length) timer = setTimeout(type, 90);
            else timer = setTimeout(() => executeRef.current(cmd), 350);
        };
        timer = setTimeout(type, 500);
        return () => clearTimeout(timer);
    }, [inView]);

    useEffect(() => {
        const body = bodyRef.current;
        if (body) body.scrollTop = body.scrollHeight;
    }, [entries]);

    const onKeyDown = e => {
        if (e.key === "Enter") {
            execute(input);
        } else if (e.key === "ArrowUp" && history.length) {
            e.preventDefault();
            const next = Math.min(cursor + 1, history.length - 1);
            setCursor(next);
            setInput(history[next]);
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            const next = cursor - 1;
            setCursor(next);
            setInput(next >= 0 ? history[next] : "");
        } else if (e.key === "Tab") {
            e.preventDefault();
            const match = Object.keys(COMMANDS).find(c => c.startsWith(input.toLowerCase()) && input);
            if (match) setInput(match);
        } else if (e.key === "l" && e.ctrlKey) {
            e.preventDefault();
            setEntries([]);
        }
    };

    return (
        <Window ref={rootRef} onClick={() => inputRef.current?.focus({ preventScroll: true })}>
            <Chrome>
                <span />
                <span />
                <span />
                <p>neeraja@portfolio — zsh</p>
            </Chrome>
            <Body ref={bodyRef}>
                <Muted>Type a command, or click one below. Try “help”.</Muted>
                {entries.map(entry => (
                    <Entry key={entry.id}>
                        <div>
                            <Prompt>{PROMPT}</Prompt> {entry.cmd}
                        </div>
                        {entry.output}
                    </Entry>
                ))}
                <InputRow>
                    <Prompt>{PROMPT}</Prompt>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={onKeyDown}
                        aria-label="Terminal command"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck="false"
                    />
                </InputRow>
            </Body>
            <Chips>
                {SUGGESTED.map(cmd => (
                    <Chip
                        key={cmd}
                        type="button"
                        onClick={e => {
                            e.stopPropagation();
                            execute(cmd);
                        }}
                    >
                        {cmd}
                    </Chip>
                ))}
            </Chips>
        </Window>
    );
};

export default Terminal;
