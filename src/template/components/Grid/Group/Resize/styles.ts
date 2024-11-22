import {css, styled} from "styled-components";

export const Handle = styled.span<{$active: boolean }>`
    position: absolute;
    border-radius: 50%;
    background: #ef3071;
    transition: .2s ease-out;
    opacity: 0;
    transform-origin: center center;

    &:hover {
        opacity: 1;
        background: #FF0C5E;
        transform: scale(1.2);
        
    }

    ${({$active}) => $active && css`
        opacity: 1;
        background: #FF0C5E;
    `}
`;
