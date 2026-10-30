import React, { useEffect, useRef, useState } from "react";
import {
    After,
    Before,
    Degree,
    Dot,
    Highlight,
    Highlights,
    Impact,
    Item,
    Job,
    List,
    Meta,
    More,
    Rail,
    Role,
    Stat,
    StatLabel,
    StatValue,
    Timeline,
} from "./style";
import { Section, Tag, Tags } from "../common/style";
import SectionHeader from "../common/SectionHeader";
import Reveal from "../common/Reveal";
import { useCountUp, useInView } from "../common/effects";
import { education, experience } from "../../data/resume";

const VISIBLE = 5;

// Tracks how far a line at 55% of the viewport has travelled down the timeline,
// and which timeline dots it has passed.
const useTimeline = ref => {
    const [state, setState] = useState({ progress: 0, passed: 0 });

    useEffect(() => {
        let frame = null;
        const update = () => {
            frame = null;
            const node = ref.current;
            if (!node) return;
            const line = window.innerHeight * 0.55;
            const rect = node.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
            const passed = [...node.querySelectorAll("[data-dot]")].filter(
                dot => dot.getBoundingClientRect().top < line
            ).length;
            setState(prev => (prev.progress === progress && prev.passed === passed ? prev : { progress, passed }));
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [ref]);

    return state;
};

const StatItem = ({ stat, active }) => {
    const count = useCountUp(stat.count || 0, active);

    return (
        <Stat>
            <StatLabel>{stat.label}</StatLabel>
            <StatValue>
                {stat.count ? (
                    `${count.toLocaleString("en-US")}${count === stat.count ? stat.suffix : ""}`
                ) : (
                    <>
                        <Before $done={active}>{stat.from}</Before>
                        <After $done={active}>{stat.to}</After>
                    </>
                )}
            </StatValue>
        </Stat>
    );
};

const ImpactStats = ({ impact }) => {
    const [ref, inView] = useInView(0.5);

    return (
        <Impact ref={ref}>
            {impact.map(stat => (
                <StatItem key={stat.label} stat={stat} active={inView} />
            ))}
        </Impact>
    );
};

const JobCard = ({ job }) => {
    const [expanded, setExpanded] = useState(false);
    const hidden = job.highlights.length - VISIBLE;
    const shown = expanded || hidden <= 0 ? job.highlights : job.highlights.slice(0, VISIBLE);

    return (
        <Job>
            <Meta>
                <p>{job.period}</p>
                <p>{job.location}</p>
            </Meta>
            <div>
                <Role>
                    {job.role} <span>· {job.company}</span>
                </Role>
                {job.impact && <ImpactStats impact={job.impact} />}
                <Highlights>
                    {shown.map((item, i) => (
                        <Highlight key={item.title} $delay={i >= VISIBLE ? (i - VISIBLE) * 60 : 0}>
                            <strong>{item.title}</strong> {item.detail}
                        </Highlight>
                    ))}
                </Highlights>
                {hidden > 0 && (
                    <More type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                        {expanded ? "− show less" : `+ ${hidden} more`}
                    </More>
                )}
                <Tags aria-label="Tech stack">
                    {job.stack.map(tech => (
                        <Tag key={tech}>{tech}</Tag>
                    ))}
                </Tags>
            </div>
        </Job>
    );
};

const Experience = () => {
    const timelineRef = useRef(null);
    const { progress, passed } = useTimeline(timelineRef);

    return (
        <Section id="experience">
            <SectionHeader index="02" eyebrow="Experience" title="Where I've worked" />
            <Timeline ref={timelineRef}>
                <Rail $progress={progress} aria-hidden="true" />
                <List>
                    {experience.map((job, i) => (
                        <Reveal as={Item} key={job.company}>
                            <Dot data-dot $lit={passed > i} />
                            <JobCard job={job} />
                        </Reveal>
                    ))}
                    <Reveal as={Item}>
                        <Dot data-dot $lit={passed > experience.length} />
                        <Degree>
                            <Meta>
                                <p>{education.period}</p>
                                <p>{education.location}</p>
                            </Meta>
                            <Role>
                                {education.degree} <span>· {education.school}</span>
                            </Role>
                        </Degree>
                    </Reveal>
                </List>
            </Timeline>
        </Section>
    );
};

export default Experience;
