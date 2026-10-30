import styled from "styled-components";
import { Card } from "../common/style";

export const Wrapper = styled.div`
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 48px;
    align-items: start;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 32px;
    }
`;

export const Pitch = styled.p`
    color: var(--muted);
    font-size: 17px;
    margin-bottom: 32px;
`;

export const Channels = styled.ul`
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const Channel = styled.a`
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
    transition: border-color 0.15s ease;

    svg {
        font-size: 20px;
        color: var(--accent);
        flex-shrink: 0;
    }

    span {
        color: var(--muted);
        font-size: 14px;
        margin-left: auto;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    &:hover {
        border-color: var(--accent);
    }
`;

export const CopyButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 12px 18px;
    border: 1px dashed ${props => (props.$copied ? "var(--accent)" : "var(--border)")};
    border-radius: 10px;
    background: ${props => (props.$copied ? "var(--accent-soft)" : "transparent")};
    color: ${props => (props.$copied ? "var(--accent)" : "var(--muted)")};
    font-family: var(--font-mono);
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        color: var(--accent);
        border-color: var(--accent);
    }
`;

export const ContactForm = styled(Card).attrs({ as: "form" })`
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 28px;
`;

export const Label = styled.label`
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
`;

const field = `
    width: 100%;
    padding: 12px 14px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--bg);
    color: var(--text);
    font-family: inherit;
    font-size: 15px;
    transition: border-color 0.15s ease;

    &::placeholder {
        color: #566074;
    }

    &:focus {
        outline: none;
        border-color: var(--accent);
    }
`;

export const Input = styled.input`
    ${field}
`;

export const Message = styled.textarea`
    ${field}
    resize: vertical;
    min-height: 120px;
`;

export const Submit = styled.button`
    align-self: flex-start;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    background: var(--accent);
    color: var(--bg);
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.15s ease;

    &:hover {
        background: var(--accent-strong);
    }

    &:disabled {
        opacity: 0.6;
        cursor: wait;
    }
`;

export const Bottom = styled.footer`
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 32px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--muted);

    kbd {
        padding: 1px 6px;
        border: 1px solid var(--border);
        border-radius: 4px;
        background: var(--surface);
        font-family: inherit;
        font-size: 12px;
    }
`;
