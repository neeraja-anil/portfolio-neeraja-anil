import styled from "styled-components";
import { mobile } from "../../responsive";
import { Card } from "../common/style";

export const Timeline = styled.div`
    position: relative;
    padding-left: 44px;

    &::before {
        content: "";
        position: absolute;
        left: 9px;
        top: 8px;
        bottom: 8px;
        width: 2px;
        background: var(--border);
    }

    @media (max-width: 800px) {
        padding-left: 30px;

        &::before {
            left: 7px;
        }
    }
`;

export const Rail = styled.div.attrs(props => ({ style: { height: `calc(${props.$progress * 100}% - 16px)` } }))`
    position: absolute;
    left: 9px;
    top: 8px;
    width: 2px;
    min-height: 0;
    background: linear-gradient(var(--accent), #a78bfa);
    box-shadow: 0 0 12px var(--accent);

    @media (max-width: 800px) {
        left: 7px;
    }
`;

export const List = styled.ol`
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

export const Item = styled.li`
    position: relative;
`;

export const Dot = styled.span`
    position: absolute;
    left: -44px;
    top: 34px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid ${props => (props.$lit ? "var(--accent)" : "var(--border)")};
    background: var(--bg);
    box-shadow: ${props => (props.$lit ? "0 0 0 5px var(--accent-soft)" : "none")};
    transition: border-color 0.3s ease, box-shadow 0.3s ease;

    &::after {
        content: "";
        position: absolute;
        inset: 4px;
        border-radius: 50%;
        background: ${props => (props.$lit ? "var(--accent)" : "transparent")};
        transition: background-color 0.3s ease;
    }

    @media (max-width: 800px) {
        left: -30px;
        width: 16px;
        height: 16px;

        &::after {
            inset: 3px;
        }
    }
`;

export const Job = styled(Card)`
    display: grid;
    grid-template-columns: 180px 1fr;
    gap: 32px;
    padding: 32px;
    ${mobile({ gridTemplateColumns: "1fr", gap: "12px", padding: "22px 18px" })}
`;

export const Meta = styled.div`
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--muted);

    p:first-child {
        color: var(--accent);
        margin-bottom: 4px;
    }
`;

export const Role = styled.h3`
    font-size: 21px;
    font-weight: 700;
    letter-spacing: -0.01em;

    span {
        color: var(--muted);
        font-weight: 500;
    }
`;

export const Highlights = styled.ul`
    list-style: none;
    margin: 20px 0 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const Highlight = styled.li`
    position: relative;
    padding-left: 22px;
    color: var(--muted);
    font-size: 15.5px;
    animation: highlightIn 0.35s ease both;
    animation-delay: ${props => props.$delay || 0}ms;

    &::before {
        content: "";
        position: absolute;
        left: 2px;
        top: 0.7em;
        width: 8px;
        height: 2px;
        background: var(--accent);
    }

    strong {
        color: var(--text);
        font-weight: 600;
    }

    @keyframes highlightIn {
        from {
            opacity: 0;
            transform: translateY(4px);
        }
    }
`;

export const More = styled.button`
    margin: 0 0 20px 22px;
    padding: 0;
    border: none;
    background: none;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 13px;
    cursor: pointer;

    &:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
    }
`;

export const Degree = styled(Job)`
    align-items: center;
    background: transparent;
    border-style: dashed;
`;

/* --- Impact stats (animated when the card scrolls into view) --- */

export const Impact = styled.dl`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
    margin-top: 18px;

    @media (max-width: 700px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
`;

// Label comes first in the markup (dt before dd) but renders below the value.
export const Stat = styled.div`
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    padding: 12px 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: rgba(10, 13, 20, 0.5);
`;

export const StatValue = styled.dd`
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 0 8px;
    font-family: var(--font-mono);
    font-size: clamp(16px, 1.9vw, 19px);
    font-weight: 500;
    color: var(--accent-strong);
    white-space: nowrap;
`;

export const StatLabel = styled.dt`
    margin-top: 4px;
    font-size: 12.5px;
    line-height: 1.4;
    color: var(--muted);
`;

export const Before = styled.s`
    position: relative;
    text-decoration: none;
    color: var(--muted);
    font-size: 0.8em;

    &::after {
        content: "";
        position: absolute;
        left: -2px;
        right: -2px;
        top: 52%;
        height: 2px;
        background: #f87171;
        transform-origin: left;
        transform: scaleX(${props => (props.$done ? 1 : 0)});
        transition: transform 0.5s ease 0.3s;
    }
`;

export const After = styled.span`
    opacity: ${props => (props.$done ? 1 : 0)};
    transform: translateX(${props => (props.$done ? "0" : "-8px")});
    transition: opacity 0.5s ease 0.8s, transform 0.5s ease 0.8s;
`;
