import {css, styled} from "styled-components";

export const Group = styled.div<{ $isDragging: boolean }>`
    width: 100%;
    height: 100%;
    display: flex;
    padding: 12px;
    position: absolute;
    top: 0;
    left: 0;
    background: rgba(232, 59, 20, 0.5);
    box-shadow: none;

    cursor: grab;

    > div {
        background: green;
        width: 100%;
        height: 100%;
        position: relative;
    }

    ${({$isDragging}) => $isDragging && css`
        z-index: 1;
        background: rgb(232, 59, 20);
        box-shadow: rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px;
    `}
`;
