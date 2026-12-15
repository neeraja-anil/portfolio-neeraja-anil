import React from "react";
import { SiGithub } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { CardLink, Demo, DemoLink, DemoNote, Desc, Grid, Header, Intro, Project, Title } from "./style";
import { Section, Tag, Tags } from "../common/style";
import SectionHeader from "../common/SectionHeader";
import Reveal from "../common/Reveal";
import { profile, projects } from "../../data/resume";

// Tilts a card slightly toward the pointer.
const tilt = e => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-2px)`;
};

const untilt = e => {
    e.currentTarget.style.transform = "";
};

const Projects = () => {
    return (
        <Section id="projects">
            <SectionHeader index="04" eyebrow="Projects" title="Side projects">
                <Intro>
                    Things I build on my own time, mostly modern Java. More on{" "}
                    <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                        GitHub
                    </a>
                    .
                </Intro>
            </SectionHeader>
            <Grid>
                {projects.map((project, index) => (
                    <Reveal key={project.name} delay={index * 80}>
                        <Project onMouseMove={tilt} onMouseLeave={untilt}>
                            <Header>
                                <Title>
                                    <CardLink href={project.github} target="_blank" rel="noreferrer">
                                        {project.name}
                                    </CardLink>
                                </Title>
                                <span aria-hidden="true">
                                    <SiGithub /> <FiArrowUpRight />
                                </span>
                            </Header>
                            <Desc>{project.desc}</Desc>
                            {project.demo && (
                                <Demo>
                                    <DemoLink href={project.demo.url} target="_blank" rel="noreferrer">
                                        Live demo <FiArrowUpRight />
                                    </DemoLink>
                                    {project.demo.login && (
                                        <DemoNote>
                                            Sign in as <code>{project.demo.login.username}</code> /{" "}
                                            <code>{project.demo.login.password}</code>
                                        </DemoNote>
                                    )}
                                    {project.demo.note && <DemoNote>{project.demo.note}</DemoNote>}
                                </Demo>
                            )}
                            <Tags>
                                {project.stack.map(tech => (
                                    <Tag key={tech}>{tech}</Tag>
                                ))}
                            </Tags>
                        </Project>
                    </Reveal>
                ))}
            </Grid>
        </Section>
    );
};

export default Projects;
