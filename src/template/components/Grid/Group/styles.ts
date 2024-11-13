import {css, styled} from "styled-components";

export const Group = styled.div<{ $isDragging: boolean, $draggedOver: boolean, $isGrouped: boolean }>`
    width: 100%;
    height: 100%;
    display: flex;
    position: absolute;
    box-shadow: none;
    cursor: grab;
    outline: 4px solid transparent;
    border-radius: 12px;
    overflow: clip;
    transform-origin: 0 0;
    background: rgba(0, 128, 0, 0.4);

    ${({$isDragging}) => $isDragging && css`
        z-index: 1;
        outline-color: rgba(232, 59, 20, 0.8);
        box-shadow: rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px;

        > div {
            opacity: .5;
        }
    `}

    ${({$draggedOver, $isGrouped, $isDragging}) => css`
        z-index: ${$isDragging ? 1 : 0};
        outline-color: ${$draggedOver ? 'limegreen' : $isDragging ? 'rgb(232, 59, 20)' : 'transparent'};
        box-shadow: ${$draggedOver ? 'rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px' : 'none'};

        > div {
            width: 100%;
            height: 100%;
            position: relative;
            transition: .15s ease-out;
            display: flex;
            opacity: ${$isDragging ? 0.5 : 1};
            padding: ${$isGrouped || $draggedOver ? "12px" : "0"};
            gap: 12px;
        }

        &:hover {
            outline-color: red;
        }`
    };
`;
