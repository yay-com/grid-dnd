import {styled} from "styled-components";

export const GridDotContainer = styled.div`
    display: grid;
    justify-content: space-between;
    align-content: space-between;
    width: 100%;
    height: 100%;
    pointer-events: none;
    position: absolute;
    top: 0;
    left: 0;
`;

export const GridBoxContainer = styled(GridDotContainer)`
    padding: 12px;
    gap: 12px;
    justify-content: center;
    align-items: center;
`

export const GridBox = styled.div`
    background: #031b2a;
    width: 100%;
    height: 100%;
    border-radius: 12px;
`;

export const GridDot = styled.div`
    background: #13467f;
    width: 100%;
    height: 100%;
    border-radius: 50%;
`;
