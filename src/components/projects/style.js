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

export const Project = styled(Card).attrs({ as: "a" })`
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

export const Desc = styled.p`
    flex: 1;
    color: var(--muted);
    font-size: 15.5px;
    margin-bottom: 24px;
`;
