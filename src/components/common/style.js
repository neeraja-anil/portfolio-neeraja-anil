import styled, { css } from "styled-components";
import { mobile } from "../../responsive";

export const Section = styled.section`
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 110px 32px;
    scroll-margin-top: var(--nav-height);
    ${mobile({ padding: "72px 20px" })}
`;

export const Eyebrow = styled.p`
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
`;

export const Heading = styled.h2`
    font-size: clamp(30px, 4.4vw, 44px);
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.15;
    margin-bottom: 40px;
`;

export const Tags = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
`;

export const Tag = styled.li`
    font-family: var(--font-mono);
    font-size: 12.5px;
    padding: 4px 10px;
    border-radius: 999px;
    color: var(--accent-strong);
    background: var(--accent-soft);
`;

const buttonBase = css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 20px;
    border-radius: 8px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.15s ease, background-color 0.15s ease, border-color 0.15s ease,
        box-shadow 0.15s ease;

    &:hover {
        transform: translateY(-1px);
    }
`;

export const PrimaryButton = styled.a`
    ${buttonBase}
    border: 1px solid var(--accent);
    background: var(--accent);
    color: var(--bg);

    &:hover {
        background: var(--accent-strong);
        box-shadow: 0 8px 30px -8px var(--accent);
    }
`;

export const GhostButton = styled.a`
    ${buttonBase}
    border: 1px solid var(--border);
    background: rgba(16, 21, 31, 0.6);
    color: var(--text);

    &:hover {
        border-color: var(--accent);
    }
`;

// Cards light up under the cursor; --mx / --my come from useSpotlight().
export const Card = styled.div.attrs(props => ({ className: `spotlight ${props.className || ""}` }))`
    position: relative;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    isolation: isolate;

    &::before {
        content: "";
        position: absolute;
        inset: -1px;
        z-index: -1;
        border-radius: inherit;
        padding: 1px;
        background: radial-gradient(
            420px circle at var(--mx, -500px) var(--my, -500px),
            rgba(45, 212, 191, 0.55),
            transparent 45%
        );
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
    }

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: radial-gradient(
            500px circle at var(--mx, -500px) var(--my, -500px),
            rgba(45, 212, 191, 0.06),
            transparent 50%
        );
        pointer-events: none;
    }
`;
