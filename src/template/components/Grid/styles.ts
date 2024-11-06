import {styled} from "styled-components";

export const GridWrapper = styled.div`
    width: 100%;
    height: 100%;
    gap: 12px;
    position: relative;
    outline: 4px solid grey;
    padding: 24px;
`;

export const GridDotsContainer = styled.div`
    display: grid;
    width: 100%;
    height: 100%;
    justify-content: space-between;
    align-content: space-between;
    gap: 4px;
`;

export const GridDot = styled.div`
    background: grey;
    width: 100%;
    height: 100%;
    border-radius: 50%;
`;
