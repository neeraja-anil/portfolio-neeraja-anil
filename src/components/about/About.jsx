import React from "react";
import { Fact, Facts, Text, Wrapper } from "./style";
import Terminal from "./Terminal";
import { Section } from "../common/style";
import SectionHeader from "../common/SectionHeader";
import Reveal from "../common/Reveal";
import { education, profile, summary } from "../../data/resume";

const facts = [
    { label: "Based in", value: profile.location },
    { label: "Currently", value: profile.company },
    { label: "Experience", value: "3 years" },
    { label: "Education", value: education.degree },
];

const About = () => {
    return (
        <Section id="about">
            <SectionHeader index="01" eyebrow="About" title="Software Development Engineer" />
            <Wrapper>
                <Reveal>
                    <Text>
                        {summary.map(paragraph => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </Text>
                    <Facts>
                        {facts.map(fact => (
                            <Fact key={fact.label}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </Fact>
                        ))}
                    </Facts>
                </Reveal>
                <Reveal delay={120}>
                    <Terminal />
                </Reveal>
            </Wrapper>
        </Section>
    );
};

export default About;
