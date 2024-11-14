import {styled} from "styled-components";

export const Items = styled.div<{ $isGrouped: boolean, $draggedOver: boolean }>`
    width: 100%;
    height: 100%;
    position: relative;
    transition: .15s ease-out;
    padding: ${({$isGrouped, $draggedOver}) => $isGrouped || $draggedOver ? "12px" : "0"};
`;

export const ItemsWrapper = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
`;
