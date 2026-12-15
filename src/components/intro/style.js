import styled from "styled-components";
import { mobile } from "../../responsive";

export const Container = styled.section`
    position: relative;
    overflow: hidden;
    padding-top: var(--nav-height);

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image: linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
        background-size: 56px 56px;
        mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, black 10%, transparent 75%);
        -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, black 10%, transparent 75%);
        opacity: 0.4;
        pointer-events: none;
    }
`;

export const Glow = styled.div`
    position: absolute;
    width: 620px;
    height: 620px;
    border-radius: 50%;
    pointer-events: none;
    filter: blur(20px);
    background: radial-gradient(circle, ${props => props.$color}, transparent 65%);
    top: ${props => props.$top};
    left: ${props => props.$left};
    animation: drift ${props => props.$speed}s ease-in-out infinite alternate;

    @keyframes drift {
        to {
            transform: translate(60px, 40px) scale(1.1);
        }
    }
`;

export const Wrapper = styled.div`
    position: relative;
    z-index: 1;
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 80px 32px 24px;
    ${mobile({ padding: "48px 20px 8px" })}
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 48px;
    align-items: center;

    @media (max-width: 980px) {
        grid-template-columns: 1fr;
        gap: 48px;
    }
`;

export const Status = styled.p`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-mono);
    font-size: 12.5px;
    color: var(--muted);
    padding: 6px 14px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
    margin-bottom: 28px;

    @media (max-width: 480px) {
        .long {
            display: none;
        }
    }

    i {
        flex-shrink: 0;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent);
        animation: ping 2s ease-out infinite;
    }

    @keyframes ping {
        0% {
            box-shadow: 0 0 0 0 rgba(45, 212, 191, 0.6);
        }
        100% {
            box-shadow: 0 0 0 10px rgba(45, 212, 191, 0);
        }
    }
`;

export const Title = styled.h1`
    font-size: clamp(36px, 4.4vw, 52px);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.06;
`;

// Sits on its own line with a fixed height so typing never reflows the heading.
export const Rotating = styled.span`
    display: block;
    min-height: 1.06em;
    width: fit-content;
    background: linear-gradient(90deg, var(--accent), #a78bfa);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;

    &::after {
        content: "";
        display: inline-block;
        width: 3px;
        height: 0.85em;
        margin-left: 4px;
        vertical-align: -0.06em;
        background: var(--accent);
        animation: blink 1s steps(1) infinite;
    }

    @keyframes blink {
        50% {
            opacity: 0;
        }
    }
`;

export const Lead = styled.p`
    margin-top: 24px;
    max-width: 540px;
    font-size: clamp(16px, 1.8vw, 18.5px);
    color: var(--muted);

    strong {
        color: var(--text);
        font-weight: 600;
    }
`;

export const Actions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-top: 36px;
`;

export const Socials = styled.div`
    display: flex;
    gap: 4px;
`;

export const SocialLink = styled.a`
    display: flex;
    padding: 10px;
    font-size: 21px;
    color: var(--muted);
    border-radius: 8px;
    transition: color 0.15s ease, transform 0.15s ease;

    &:hover {
        color: var(--accent);
        transform: translateY(-2px);
    }
`;
