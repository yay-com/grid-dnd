import {css, styled} from "styled-components";

export const Item = styled.div<{ $newItem?: boolean, $first: boolean, $last: boolean }>`
    width: 100%;
    height: 100%;
    overflow: clip;
    position: absolute;
    top: 0;
    overflow: hidden;

    ${({$newItem}) => $newItem && css`
        z-index: 1;
        outline: 4px solid #FF0C5E;
    `}

    ${({$first, $last}) => css`
        border-top-left-radius: ${$first ? '8px' : 0};
        border-bottom-left-radius: ${$first ? '8px' : 0};
        border-top-right-radius: ${$last ? '8px' : 0};
        border-bottom-right-radius: ${$last ? '8px' : 0};
    `}
`;
