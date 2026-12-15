import styled from "styled-components";
import { Link } from "react-scroll";
import { RiMenu4Line } from "react-icons/ri";
import { mobile } from "../../responsive";

const collapse = "@media (max-width: 1000px)";

export const Container = styled.header`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    height: var(--nav-height);
    background: ${props => (props.$scrolled ? "rgba(10, 13, 20, 0.82)" : "transparent")};
    backdrop-filter: ${props => (props.$scrolled ? "blur(12px)" : "none")};
    border-bottom: 1px solid ${props => (props.$scrolled ? "var(--border)" : "transparent")};
    transition: background-color 0.2s ease, border-color 0.2s ease;
`;

export const Progress = styled.div.attrs(props => ({ style: { transform: `scaleX(${props.$progress})` } }))`
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    transform-origin: left;
    background: linear-gradient(90deg, var(--accent), #a78bfa);
`;

export const Wrapper = styled.nav`
    max-width: var(--max-width);
    height: 100%;
    margin: 0 auto;
    padding: 0 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    ${mobile({ padding: "0 20px" })}
`;

export const Logo = styled(Link)`
    font-family: var(--font-mono);
    font-size: 18px;
    font-weight: 500;
    cursor: pointer;

    span {
        color: var(--accent);
    }
`;

export const Right = styled.div`
    display: flex;
    align-items: center;
    gap: 22px;
    ${mobile({ gap: "12px" })}
`;

export const Links = styled.div`
    display: flex;
    gap: 24px;

    ${collapse} {
        display: none;
    }
`;

export const Item = styled(Link)`
    position: relative;
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
    cursor: pointer;
    transition: color 0.15s ease;

    &::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: -6px;
        height: 2px;
        border-radius: 2px;
        background: var(--accent);
        transform: scaleX(0);
        transition: transform 0.25s ease;
    }

    &:hover,
    &.active {
        color: var(--text);
    }

    &.active::after {
        transform: scaleX(1);
    }
`;

export const PaletteButton = styled.button`
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 10px;
    border: 1px solid var(--border);
    border-radius: 8px;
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

export const ResumeButton = styled.a`
    font-size: 14px;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 8px;
    border: 1px solid var(--accent);
    color: var(--accent);
    transition: background-color 0.15s ease;

    &:hover {
        background: var(--accent-soft);
    }
    ${mobile({ display: "none" })}
`;

export const MenuButton = styled.button`
    display: none;
    background: none;
    border: none;
    color: var(--text);
    cursor: pointer;

    ${collapse} {
        display: flex;
    }
`;

export const MenuIcon = styled(RiMenu4Line)`
    font-size: 26px;
`;
