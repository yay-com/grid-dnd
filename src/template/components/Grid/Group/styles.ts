import {css, styled} from "styled-components";
import {Items} from "@components/Grid/Group/Items/styles";
import {Handle} from "@components/Grid/Group/Resize/styles";

export const Group = styled.div<{
    $isDragging: boolean,
    $draggedOver: boolean,
    $isGrouped: boolean,
}>`
    width: 100%;
    height: 100%;
    display: flex;
    position: absolute;
    box-shadow: none;
    cursor: grab;
    outline: 4px solid transparent;
    border-radius: 12px;
    transform-origin: 0 0;

    ${({$isDragging}) => $isDragging && css`
        z-index: 1;
        outline-color: #FF0C5E;
        box-shadow: rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px;

        > ${Items} {
            opacity: .5;
        }
    `}

    ${({$draggedOver, $isDragging}) => css`
        z-index: ${$isDragging ? 1 : 0};
        outline-color: ${$draggedOver ? '#FF0C5E90' : $isDragging ? '#FF0C5E90' : 'transparent'};
        box-shadow: ${$draggedOver ? 'rgba(50, 50, 93, 0.25) 0 50px 100px -20px, rgba(0, 0, 0, 0.3) 0 30px 60px -30px' : 'none'};
        pointer-events: ${$isDragging ? 'none' : 'auto'};
        
        ${Clip} {
            opacity: ${$isDragging ? 0.5 : 1};
        }

        ${(!$draggedOver) && css`
            &:hover {
                outline-color: #FF0C5E90;
                z-index: 1;

                ${Handle} {
                    opacity: 1;
                }
            }
        `}`
    };
`;

export const Clip = styled.div`
    border-radius: 12px;
    overflow: clip;
    position: relative;
    width: 100%;
    height: 100%;
    background: rgb(124, 240, 255);
`;
