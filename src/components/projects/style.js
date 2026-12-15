import styled from "styled-components";
import { Card } from "../common/style";

export const Intro = styled.p`
    max-width: 620px;
    margin-top: 14px;
    color: var(--muted);
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;

    @media (max-width: 800px) {
        grid-template-columns: 1fr;
    }
`;

export const Project = styled(Card).attrs({ as: "article" })`
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 28px;
    transition: border-color 0.2s ease, transform 0.15s ease-out;

    &:hover {
        border-color: var(--accent);
        transform: translateY(-2px);
    }
`;

export const Header = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    font-size: 20px;
    color: var(--muted);

    ${Project}:hover & {
        color: var(--accent);
    }
`;

export const Title = styled.h3`
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
`;

// The title link stretches over the whole card, so clicking anywhere opens the code.
export const CardLink = styled.a`
    color: inherit;

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
    }

    &:focus-visible {
        outline: none;
    }

    &:focus-visible::after {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
    }
`;

// Sits above the stretched title link, so the demo link can be clicked and the login selected and copied.
export const Demo = styled.div`
    position: relative;
    z-index: 1;
    align-self: flex-start;
    margin-bottom: 18px;
    font-family: var(--font-mono);
    font-size: 13.5px;
`;

export const DemoLink = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--accent);

    &:hover {
        text-decoration: underline;
    }
`;

export const DemoNote = styled.p`
    margin-top: 6px;
    font-size: 12.5px;
    color: var(--muted);

    code {
        color: var(--text);
    }
`;

export const Desc = styled.p`
    flex: 1;
    color: var(--muted);
    font-size: 15.5px;
    margin-bottom: 24px;
`;
