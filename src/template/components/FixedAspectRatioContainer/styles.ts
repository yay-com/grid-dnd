import {styled} from "styled-components";

export const HorizontalContainer = styled.div`
    width: 100%;
    height: auto;
    max-height: 100%;
    max-width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
`;

export const VerticalContainer = styled(HorizontalContainer)`
    width: auto;
    height: 100%;
    position: relative;
`;

export const ContentContainer = styled.div`
    position: fixed;
    bottom: 0;
    left: 0;
`;

export const Content = styled.div`
    width: 100%;
    height: 100%;
    max-height: 100%;
`;
