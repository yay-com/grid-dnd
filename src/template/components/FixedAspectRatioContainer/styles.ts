import {styled} from "styled-components";

export const HorizontalContainer = styled.div`
    height: 100%;
    width: auto;
    position: relative;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const VerticalContainer = styled(HorizontalContainer)`
    width: auto;
    height: 100%;
    position: relative;
    max-width: 100%;
    max-height: max-content;
`;

export const ContentContainer = styled.div`
    position: fixed;
    bottom: 0;
    left: 0;
`;
