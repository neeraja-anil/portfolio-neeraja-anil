import React from "react";
import styled from "styled-components";
import { useInView, useScramble } from "./effects";
import { Eyebrow, Heading } from "./style";

const Header = styled.div`
    margin-bottom: 40px;

    ${Heading} {
        margin-bottom: 0;
    }
`;

const Index = styled.span`
    color: var(--muted);
    margin-right: 10px;
`;

const Layered = styled.span`
    position: relative;
    display: block;

    > span:first-child {
        visibility: hidden;
    }

    > span:last-child {
        position: absolute;
        inset: 0;
    }
`;

// The final text reserves the layout; the scramble is drawn over it, so the
// effect never changes the page height (which would throw off scrolling).
export const ScrambleText = ({ text, active, duration }) => {
    const output = useScramble(text, active, duration);

    return (
        <Layered>
            <span>{text}</span>
            <span aria-hidden="true">{output}</span>
        </Layered>
    );
};

// Numbered eyebrow + heading that decodes itself when it scrolls into view.
const SectionHeader = ({ index, eyebrow, title, children }) => {
    const [ref, inView] = useInView(0.4);

    return (
        <Header ref={ref}>
            <Eyebrow>
                <Index>{index}</Index>
                {eyebrow}
            </Eyebrow>
            <Heading>
                <ScrambleText text={title} active={inView} />
            </Heading>
            {children}
        </Header>
    );
};

export default SectionHeader;
