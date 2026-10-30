import React from "react";
import { SiGithub } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { Desc, Grid, Header, Intro, Project, Title } from "./style";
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
                    Full-stack apps I built on my own time. More on{" "}
                    <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                        GitHub
                    </a>
                    .
                </Intro>
            </SectionHeader>
            <Grid>
                {projects.map((project, index) => (
                    <Reveal key={project.name} delay={index * 80}>
                        <Project href={project.github} target="_blank" rel="noreferrer" onMouseMove={tilt} onMouseLeave={untilt}>
                            <Header>
                                <Title>{project.name}</Title>
                                <span>
                                    <SiGithub /> <FiArrowUpRight />
                                </span>
                            </Header>
                            <Desc>{project.desc}</Desc>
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
