import {css, styled} from "styled-components";

export const Group = styled.div<{ $isDragging: boolean }>`
    width: 100%;
    height: 100%;
    display: flex;
    position: absolute;
    background: transparent;
    box-shadow: none;
    cursor: grab;
    outline: 4px solid transparent;
    border-radius: 12px;
    overflow: clip;
    transform-origin: 0 0;

    > div {
        background: rgba(0, 128, 0, 0.4);
        width: 100%;
        height: 100%;
        position: relative;
    }

    &:hover {
        outline-color: red;
    }

    ${({$isDragging}) => $isDragging && css`
        z-index: 1;
        outline-color: rgba(232, 59, 20, 0.8);
        box-shadow: rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px;
    `}
`;
