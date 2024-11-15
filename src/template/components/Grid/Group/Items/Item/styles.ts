import {css, styled} from "styled-components";

export const Item = styled.div<{ $newItem?: boolean }>`
    width: 100%;
    height: 100%;
    overflow: clip;
    position: absolute;
    top: 0;
    overflow: hidden;

    ${({$newItem}) => $newItem && css`
        outline: 4px solid #73ff00;
        z-index: 1;
    `} //&:first-of-type {
            //    border-top-left-radius: 6px;
            //    border-bottom-left-radius: 6px;
            //}
            //
            //&:last-of-type {
            //    border-top-right-radius: 6px;
            //    border-bottom-right-radius: 6px;
            //}
`;
