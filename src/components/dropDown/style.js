import styled from "styled-components";
import { Link } from "react-scroll";
import { IoClose } from "react-icons/io5";

export const Container = styled.div`
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 32px;
    background-color: rgba(10, 13, 20, 0.97);
    backdrop-filter: blur(8px);
    opacity: ${props => (props.$isOpen ? "1" : "0")};
    visibility: ${props => (props.$isOpen ? "visible" : "hidden")};
    transform: translateY(${props => (props.$isOpen ? "0" : "-16px")});
    transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s;
`;

export const CloseButton = styled.button`
    position: absolute;
    top: 20px;
    right: 20px;
    background: none;
    border: none;
    color: var(--text);
    font-size: 32px;
    cursor: pointer;
    display: flex;
`;

export const CloseIcon = IoClose;

export const Item = styled(Link)`
    font-size: 24px;
    font-weight: 600;
    color: var(--text);
    cursor: pointer;

    &:hover {
        color: var(--accent);
    }
`;

export const ResumeLink = styled.a`
    margin-top: 8px;
    font-size: 16px;
    font-weight: 600;
    padding: 10px 24px;
    border-radius: 8px;
    border: 1px solid var(--accent);
    color: var(--accent);
`;
