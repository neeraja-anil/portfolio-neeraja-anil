import styled from "styled-components";

export const Wrapper = styled.div`
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    gap: 56px;
    align-items: start;

    @media (max-width: 980px) {
        grid-template-columns: 1fr;
        gap: 40px;
    }
`;

export const Text = styled.div`
    p {
        font-size: 16.5px;
        color: var(--muted);
        margin-bottom: 18px;
    }

    p:first-child {
        color: var(--text);
        font-size: 19px;
        line-height: 1.55;
    }
`;

export const Facts = styled.dl`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-top: 32px;
`;

export const Fact = styled.div`
    padding: 14px 16px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);

    dt {
        font-family: var(--font-mono);
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--muted);
    }

    dd {
        margin-top: 4px;
        font-size: 14.5px;
        font-weight: 600;
    }
`;
