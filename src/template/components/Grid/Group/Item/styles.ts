import {css, styled} from "styled-components";

export const Item = styled.div<{$newItem?: boolean}>`
    width: 100%;
    height: 100%;
    border-radius: 12px;
    overflow: clip;
    
    ${({$newItem}) => $newItem && css`
        outline: 4px solid #73ff00;
    `}
`;
