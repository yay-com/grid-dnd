import {css, styled} from "styled-components";

export const Item = styled.div<{ $newItem?: boolean }>`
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
`;
