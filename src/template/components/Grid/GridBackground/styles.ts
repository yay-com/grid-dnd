import {styled} from "styled-components";

export const GridDotContainer = styled.div`
    display: grid;
    justify-content: space-between;
    align-content: space-between;
    width: 100%;
    height: 100%;
    pointer-events: none;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
`;

export const GridBoxContainer = styled(GridDotContainer)`
    padding: 12px;
    gap: 10px;
    justify-content: center;
    align-items: center;
`

export const GridBox = styled.div`
    background: #e7e1e1;
    width: 100%;
    height: 100%;
    border-radius: 12px;
`;

export const GridDot = styled.div`
    background: grey;
    width: 100%;
    height: 100%;
    border-radius: 50%;
`;
