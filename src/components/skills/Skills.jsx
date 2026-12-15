import React, { useState } from "react";
import { Cloud, Evidence, Filter, Filters, Group, Layout, Name, Note, Skill, Where } from "./style";
import { Section } from "../common/style";
import SectionHeader, { ScrambleText } from "../common/SectionHeader";
import Reveal from "../common/Reveal";
import { skillGroups, skills } from "../../data/resume";

const Skills = () => {
    const [filter, setFilter] = useState("All");
    const [selected, setSelected] = useState(skills.find(s => s.name === "Apache Kafka"));

    return (
        <Section id="skills">
            <SectionHeader index="03" eyebrow="Skills" title="What I work with, and where I've used it." />
            <Reveal>
                <Filters role="group" aria-label="Filter skills">
                    {["All", ...skillGroups].map(group => (
                        <Filter
                            key={group}
                            type="button"
                            $active={filter === group}
                            aria-pressed={filter === group}
                            onClick={() => {
                                setFilter(group);
                                if (group !== "All") setSelected(skills.find(s => s.group === group));
                            }}
                        >
                            {group}
                        </Filter>
                    ))}
                </Filters>
                <Layout>
                    <Cloud>
                        {skills.map(skill => (
                            <Skill
                                key={skill.name}
                                type="button"
                                $selected={selected.name === skill.name}
                                $dim={filter !== "All" && skill.group !== filter}
                                aria-pressed={selected.name === skill.name}
                                onClick={() => setSelected(skill)}
                                onMouseEnter={() => setSelected(skill)}
                                onFocus={() => setSelected(skill)}
                            >
                                {skill.name}
                            </Skill>
                        ))}
                    </Cloud>
                    <Evidence aria-live="polite">
                        <Group>{selected.group}</Group>
                        <Name>
                            <ScrambleText text={selected.name} active duration={350} />
                        </Name>
                        <Where>used at · {selected.where}</Where>
                        <Note>{selected.note}</Note>
                    </Evidence>
                </Layout>
            </Reveal>
        </Section>
    );
};

export default Skills;
