import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FiDownload, FiMail } from "react-icons/fi";
import {
    Actions,
    Container,
    Glow,
    Grid,
    Lead,
    Rotating,
    SocialLink,
    Socials,
    Status,
    Title,
    Wrapper,
} from "./style";
import TestRunner from "./TestRunner";
import { GhostButton, PrimaryButton } from "../common/style";
import { prefersReducedMotion } from "../common/effects";
import { profile } from "../../data/resume";
import { scrollProps } from "../navbar/NavBar";

const WORDS = ["Java", "Spring Boot.", "Apache Kafka.", "Oracle & SQL.", "React, too."];

// Types and deletes each word in turn.
const useTypewriter = words => {
    const [text, setText] = useState(words[0]);

    useEffect(() => {
        if (prefersReducedMotion()) return;
        let index = 0;
        let length = words[0].length;
        let deleting = true;
        let timer;
        const tick = () => {
            const word = words[index];
            length += deleting ? -1 : 1;
            setText(word.slice(0, length));
            let delay = deleting ? 45 : 85;
            if (!deleting && length === word.length) {
                deleting = true;
                delay = 2200;
            } else if (deleting && length === 0) {
                deleting = false;
                index = (index + 1) % words.length;
                delay = 250;
            }
            timer = setTimeout(tick, delay);
        };
        timer = setTimeout(tick, 2400);
        return () => clearTimeout(timer);
    }, [words]);

    return text;
};

const Intro = () => {
    const word = useTypewriter(WORDS);

    return (
        <Container id="home">
            <Glow $color="rgba(45,212,191,0.14)" $top="-260px" $left="55%" $speed={9} />
            <Glow $color="rgba(167,139,250,0.10)" $top="200px" $left="-280px" $speed={12} />
            <Wrapper>
                <Grid>
                    <div>
                        <Status>
                            <i />
                            <span>
                                Open to new roles<span className="long"> · Backend / Java</span>
                            </span>
                        </Status>
                        {/* The label is what screen readers and copy-paste get; the animated word is decorative. */}
                        <Title aria-label="Hi, I'm Neeraja, a backend engineer who works with Java, Spring Boot, Apache Kafka, Oracle and React.">
                            <span aria-hidden="true">
                                Hi, I'm Neeraja, a backend engineer, I've worked with
                                <Rotating>{word}</Rotating>
                            </span>
                        </Title>
                        <Lead>
                            {profile.role} at <strong>{profile.company}</strong> with 3 years of
                            experience. I work on <strong>Java and Spring Boot services</strong> for a bill-payment
                            platform that handles 1M+ transactions a day, and I shipped{" "}
                            <strong>React</strong> front ends in my previous role. Now looking for my next
                            role.
                        </Lead>
                        <Actions>
                            <PrimaryButton href={profile.resume} target="_blank" rel="noreferrer">
                                Download resume <FiDownload />
                            </PrimaryButton>
                            <GhostButton as={Link} to="contact" href="#contact" {...scrollProps}>
                                Get in touch <FiMail />
                            </GhostButton>
                            <Socials>
                                <SocialLink href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                                    <SiGithub />
                                </SocialLink>
                                <SocialLink href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                    <FaLinkedin />
                                </SocialLink>
                                <SocialLink href={`mailto:${profile.email}`} aria-label="Email">
                                    <SiGmail />
                                </SocialLink>
                            </Socials>
                        </Actions>
                    </div>
                    <TestRunner />
                </Grid>
            </Wrapper>
        </Container>
    );
};

export default Intro;
