import styled from "styled-components";
import { Card } from "../common/style";

export const Filters = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 28px;
`;

export const Filter = styled.button`
    padding: 7px 14px;
    border-radius: 999px;
    border: 1px solid ${props => (props.$active ? "var(--accent)" : "var(--border)")};
    background: ${props => (props.$active ? "var(--accent-soft)" : "transparent")};
    color: ${props => (props.$active ? "var(--accent)" : "var(--muted)")};
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s ease;

    &:hover {
        color: var(--text);
    }
`;

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    gap: 28px;
    align-items: start;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
    }
`;

export const Cloud = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
`;

export const Skill = styled.button`
    padding: 10px 16px;
    border-radius: 10px;
    border: 1px solid ${props => (props.$selected ? "var(--accent)" : "var(--border)")};
    background: ${props => (props.$selected ? "var(--accent-soft)" : "var(--surface)")};
    color: ${props => (props.$selected ? "var(--accent-strong)" : "var(--text)")};
    font-family: var(--font-mono);
    font-size: 13.5px;
    cursor: pointer;
    opacity: ${props => (props.$dim ? 0.28 : 1)};
    transform: ${props => (props.$selected ? "translateY(-2px)" : "none")};
    box-shadow: ${props => (props.$selected ? "0 10px 30px -12px var(--accent)" : "none")};
    transition: all 0.2s ease;

    &:hover {
        opacity: 1;
        border-color: var(--accent);
    }
`;

export const Evidence = styled(Card)`
    position: sticky;
    top: calc(var(--nav-height) + 24px);
    padding: 28px;
    min-height: 230px;

    @media (max-width: 900px) {
        position: static;
        order: -1;
        min-height: 0;
    }
`;

export const Group = styled.p`
    font-family: var(--font-mono);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
`;

export const Name = styled.h3`
    margin: 8px 0 14px;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--accent-strong);
`;

export const Where = styled.span`
    display: inline-block;
    margin-bottom: 14px;
    padding: 4px 10px;
    border-radius: 6px;
    background: rgba(167, 139, 250, 0.12);
    color: #c4b5fd;
    font-family: var(--font-mono);
    font-size: 12px;
`;

export const Note = styled.p`
    color: var(--muted);
    font-size: 15.5px;
`;
