import React from "react";
import styled from "styled-components";
import { useInView } from "./effects";

const Wrapper = styled.div`
    opacity: ${props => (props.$visible ? 1 : 0)};
    transform: translateY(${props => (props.$visible ? "0" : "16px")});
    transition: opacity 0.6s ease, transform 0.6s ease;
    transition-delay: ${props => props.$delay}ms;
`;

// Fades children in the first time they scroll into view.
const Reveal = ({ children, delay = 0, as }) => {
    const [ref, visible] = useInView(0.12);

    return (
        <Wrapper as={as} ref={ref} $visible={visible} $delay={delay}>
            {children}
        </Wrapper>
    );
};

export default Reveal;
