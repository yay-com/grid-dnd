import {css, styled} from "styled-components";

export const Group = styled.div<{ $isDragging: boolean }>`
    width: 100%;
    height: 100%;
    display: flex;
    position: absolute;
    top: 0;
    left: 0;
    background: transparent;
    box-shadow: none;
    cursor: grab;
    border: 12px solid transparent;

    > div {
        background: rgba(0, 128, 0, 0.4);
        width: 100%;
        height: 100%;
        position: relative;
        border-radius: 12px;
    }
    
    &:hover {
        border-color: rgba(232, 59, 20, 0.3);
    }

    ${({$isDragging}) => $isDragging && css`
        z-index: 1;
        border-color: rgba(232, 59, 20, 0.8);
        box-shadow: rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px;
    `}
`;
