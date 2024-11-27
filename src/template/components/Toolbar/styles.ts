import {styled} from "styled-components";

export const Toolbar = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    align-items: flex-end;

    input {
        color: white;
        background: #082d3b;
        padding: 8px;
        border: 1px solid #2988a5;
        border-radius: 8px;
    }

    label {
        color: #e8e8e8;
        flex-direction: column;
    }
`;

export const Button = styled.button`
    background: #1e8ca1;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;

    &:hover {
        background: #2699af;
    }

    grid-column: 4;
`;

export const Example = styled.div`
    width: 100%;
    height: 100%;
    background: #3297e8;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 2rem;
    color: #ffffff;
    font-weight: 600;
`;
