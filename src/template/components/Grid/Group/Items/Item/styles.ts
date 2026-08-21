import {css, styled} from "styled-components";

export const Item = styled.div<{ $newItem?: boolean, $first: boolean, $last: boolean, $groupDraggedOver?: boolean }>`
    width: 100%;
    height: 100%;
    overflow: clip;
    position: absolute;
    top: 0;
    overflow: hidden;
    transition: opacity .2s ease-out;

    ${({$newItem}) => $newItem && css`
        z-index: 1;
    `}

    ${({$first, $last}) => css`
        border-top-left-radius: ${$first ? '8px' : 0};
        border-bottom-left-radius: ${$first ? '8px' : 0};
        border-top-right-radius: ${$last ? '8px' : 0};
        border-bottom-right-radius: ${$last ? '8px' : 0};
    `}

    ${({$groupDraggedOver}) => $groupDraggedOver && css`
        opacity: .5;
    `}
`;
