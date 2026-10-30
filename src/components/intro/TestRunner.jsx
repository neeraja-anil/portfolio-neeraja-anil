import React, { useCallback, useEffect, useRef, useState } from "react";
import { scroller } from "react-scroll";
import { FiPlay, FiRotateCw } from "react-icons/fi";
import { Badge, Chrome, Console, Count, Evidence, Icon, List, Progress, Row, RunButton, Toolbar, Window } from "./testRunnerStyle";
import { prefersReducedMotion, useInView } from "../common/effects";
import { skippedTest, tests } from "../../data/resume";
import { scrollProps } from "../navbar/NavBar";

const idle = () => tests.map(() => ({ status: "idle", ms: 0 }));

// A playful JUnit-style runner: every test is a claim from the resume, and expanding it shows the evidence.
const TestRunner = () => {
    const [results, setResults] = useState(idle);
    const [running, setRunning] = useState(false);
    const [open, setOpen] = useState(null);
    const [ref, inView] = useInView(0.3);
    const timers = useRef([]);

    const run = useCallback(() => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
        setResults(idle());
        setRunning(true);
        const fast = prefersReducedMotion();
        let at = 250;
        tests.forEach((_, i) => {
            const duration = fast ? 0 : 220 + Math.random() * 260;
            timers.current.push(
                setTimeout(() => setResults(r => r.map((x, j) => (j === i ? { ...x, status: "running" } : x))), at)
            );
            at += duration;
            const ms = Math.round(8 + Math.random() * 70);
            timers.current.push(
                setTimeout(() => setResults(r => r.map((x, j) => (j === i ? { status: "passed", ms } : x))), at)
            );
        });
        timers.current.push(setTimeout(() => setRunning(false), at + 100));
    }, []);

    // Run the suite once, the first time it scrolls into view.
    useEffect(() => {
        if (inView) run();
    }, [inView, run]);

    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const passed = results.filter(r => r.status === "passed");
    const done = !running && passed.length === tests.length;
    const total = passed.reduce((sum, r) => sum + r.ms, 0);

    return (
        <Window ref={ref}>
            <Chrome>
                <i />
                <i />
                <i />
                <p>NeerajaTest.java</p>
                <Badge>JUnit 5</Badge>
            </Chrome>
            <Toolbar>
                <RunButton type="button" onClick={run} disabled={running}>
                    {done ? <FiRotateCw /> : <FiPlay />} {done ? "Re-run" : "Run tests"}
                </RunButton>
                <Progress aria-hidden="true">
                    <span style={{ width: `${(passed.length / tests.length) * 100}%` }} />
                </Progress>
                <Count>
                    {passed.length}/{tests.length}
                </Count>
            </Toolbar>
            <List>
                {tests.map((test, i) => {
                    const { status, ms } = results[i];
                    const isOpen = open === i;
                    return (
                        <li key={test.name}>
                            <Row
                                type="button"
                                $status={status}
                                $open={isOpen}
                                aria-expanded={isOpen}
                                onClick={() => setOpen(isOpen ? null : i)}
                            >
                                <Icon data-status={status} aria-hidden="true">
                                    {status === "passed" && "✓"}
                                </Icon>
                                <span className="name">{test.name}()</span>
                                {status === "passed" && <span className="ms">{ms} ms</span>}
                            </Row>
                            {isOpen && (
                                <Evidence>
                                    {test.evidence}
                                    {test.link && (
                                        <button type="button" onClick={() => scroller.scrollTo(test.link, scrollProps)}>
                                            Get in touch →
                                        </button>
                                    )}
                                </Evidence>
                            )}
                        </li>
                    );
                })}
                <li>
                    <Row type="button" $status="skipped" $open={open === "skip"} onClick={() => setOpen(open === "skip" ? null : "skip")}>
                        <Icon data-status="skipped" aria-hidden="true">
                            –
                        </Icon>
                        <span className="name">{skippedTest.name}()</span>
                        <span className="ms">skipped</span>
                    </Row>
                    {open === "skip" && <Evidence $skipped>{skippedTest.reason}</Evidence>}
                </li>
            </List>
            <Console aria-live="polite">
                {done ? (
                    <>
                        <div>
                            Tests: <strong>{tests.length} passed</strong>, 1 skipped · Time: {(total / 1000).toFixed(2)}s
                        </div>
                        <strong>BUILD SUCCESSFUL</strong> · click any test to see the evidence
                    </>
                ) : running ? (
                    <div>Running NeerajaTest…</div>
                ) : (
                    <div>Press “Run tests” to check my claims.</div>
                )}
            </Console>
        </Window>
    );
};

export default TestRunner;
