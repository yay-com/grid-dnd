import {styled} from "styled-components";

export const GridWrapper = styled.div`
    width: 100%;
    height: 100%;
    gap: 12px;
    outline: 4px solid grey;
    padding: 24px;
    background: lightgray;
    position: relative;
`;

export const GridContainer = styled.div`
    width: 100%;
    height: 100%;
    position: relative;
`;

export const GridDotContainer = styled.div`
    display: grid;
    justify-content: space-between;
    align-content: space-between;
    width: 100%;
    height: 100%;
    pointer-events: none;
`;

export const GridDot = styled.div`
    background: grey;
    width: 100%;
    height: 100%;
    border-radius: 50%;
`;
