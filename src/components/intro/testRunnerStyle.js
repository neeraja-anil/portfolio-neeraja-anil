import styled from "styled-components";
import { Card } from "../common/style";

export const Window = styled(Card)`
    overflow: hidden;
    background: rgba(16, 21, 31, 0.8);
    backdrop-filter: blur(6px);
    box-shadow: 0 30px 80px -30px rgba(45, 212, 191, 0.25);
`;

export const Chrome = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--muted);

    > i {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--border);
    }

    p {
        margin-left: 10px;
        color: var(--text);
    }
`;

export const Badge = styled.span`
    margin-left: auto;
    padding: 2px 8px;
    border-radius: 999px;
    background: rgba(167, 139, 250, 0.12);
    color: #c4b5fd;
    font-size: 11px;
`;

export const Toolbar = styled.div`
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px 10px;
`;

export const RunButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    padding: 7px 14px;
    border-radius: 8px;
    border: 1px solid rgba(52, 211, 153, 0.5);
    background: rgba(52, 211, 153, 0.1);
    color: #34d399;
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.15s ease, transform 0.1s ease;

    &:hover:not(:disabled) {
        background: rgba(52, 211, 153, 0.18);
    }

    &:active:not(:disabled) {
        transform: scale(0.97);
    }

    &:disabled {
        opacity: 0.55;
        cursor: progress;
    }
`;

export const Progress = styled.div`
    flex: 1;
    height: 6px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;

    span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, #34d399, var(--accent));
        transition: width 0.25s ease;
    }
`;

export const Count = styled.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--muted);
`;

export const List = styled.ul`
    list-style: none;
    padding: 4px 8px 8px;
`;

export const Row = styled.button`
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 7px 8px;
    border: none;
    border-radius: 6px;
    background: ${props => (props.$open ? "var(--surface-2)" : "transparent")};
    color: ${props => (props.$status === "idle" ? "var(--muted)" : "var(--text)")};
    font-family: var(--font-mono);
    font-size: 12.5px;
    text-align: left;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.2s ease;

    &:hover {
        background: var(--surface-2);
    }

    &:disabled {
        cursor: default;
    }

    .name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .ms {
        color: var(--muted);
        font-size: 11px;
    }

    @media (max-width: 480px) {
        font-size: 11.5px;
    }
`;

export const Icon = styled.span`
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-size: 10px;
    font-weight: 700;
    line-height: 1;

    &[data-status="idle"] {
        border: 1.5px solid var(--border);
    }

    &[data-status="running"] {
        border: 2px solid rgba(45, 212, 191, 0.25);
        border-top-color: var(--accent);
        animation: spin 0.7s linear infinite;
    }

    &[data-status="passed"] {
        background: #34d399;
        color: var(--bg);
        animation: pop 0.25s ease;
    }

    &[data-status="skipped"] {
        border: 1.5px solid #fbbf24;
        color: #fbbf24;
    }

    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }

    @keyframes pop {
        from {
            transform: scale(0.4);
        }
    }
`;

export const Evidence = styled.p`
    margin: 2px 8px 8px 34px;
    padding: 8px 12px;
    border-left: 2px solid ${props => (props.$skipped ? "#fbbf24" : "#34d399")};
    background: rgba(10, 13, 20, 0.6);
    border-radius: 0 6px 6px 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--muted);
    animation: evidenceIn 0.2s ease;

    a,
    button {
        margin-left: 4px;
        padding: 0;
        border: none;
        background: none;
        font: inherit;
        color: var(--accent);
        cursor: pointer;
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    @keyframes evidenceIn {
        from {
            opacity: 0;
            transform: translateY(-4px);
        }
    }
`;

export const Console = styled.div`
    padding: 12px 16px;
    border-top: 1px solid var(--border);
    background: rgba(10, 13, 20, 0.6);
    font-family: var(--font-mono);
    font-size: 12px;
    line-height: 1.8;
    color: var(--muted);
    min-height: 66px;

    strong {
        font-weight: 500;
        color: #34d399;
    }
`;
