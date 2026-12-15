import styled from "styled-components";
import { Card } from "../common/style";

export const Window = styled(Card)`
    overflow: hidden;
    background: #0c1018;
    font-family: var(--font-mono);
    cursor: text;
    box-shadow: 0 30px 80px -40px rgba(167, 139, 250, 0.35);
`;

export const Chrome = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    font-size: 12px;
    color: var(--muted);

    > span {
        width: 10px;
        height: 10px;
        border-radius: 50%;
    }
    > span:nth-child(1) {
        background: #f87171;
    }
    > span:nth-child(2) {
        background: #fbbf24;
    }
    > span:nth-child(3) {
        background: #34d399;
    }

    p {
        flex: 1;
        text-align: center;
        margin-right: 46px;
    }
`;

export const Body = styled.div`
    height: 340px;
    overflow-y: auto;
    padding: 16px 18px;
    font-size: 13px;
    line-height: 1.75;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--text);

    a {
        color: var(--accent);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    @media (max-width: 480px) {
        font-size: 12px;
        height: 320px;
    }
`;

export const Entry = styled.div`
    margin-top: 10px;
`;

export const Prompt = styled.span`
    color: #a78bfa;
`;

export const Accent = styled.span`
    color: var(--accent);
`;

export const Muted = styled.span`
    color: var(--muted);
`;

export const InputRow = styled.label`
    display: flex;
    gap: 8px;
    margin-top: 10px;

    input {
        flex: 1;
        min-width: 0;
        background: transparent;
        border: none;
        outline: none;
        color: var(--text);
        font: inherit;
        caret-color: var(--accent);
    }
`;

export const Chips = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--border);
`;

export const Chip = styled.button`
    padding: 5px 10px;
    border-radius: 6px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: 12px;
    cursor: pointer;
    transition: color 0.15s ease, border-color 0.15s ease;

    &:hover {
        color: var(--accent);
        border-color: var(--accent);
    }
`;
