import {styled} from "styled-components";

export const Toolbar = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    align-items: flex-end;

    input {
        color: white;
        background: #343434;
        padding: 8px;
        border: 1px solid white;
        border-radius: 8px;
    }

    label {

        flex-direction: column;
    }
`;

export const Button = styled.button`
    background: #29a5a5;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;

    &:hover {
        background: #33b8b8;
    }

    grid-column: 4;
`;

export const Example = styled.div`
    width: 100%;
    height: 100%;
    background: #1e9ebd;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 2rem;
    color: white;
    font-weight: 600;
`;
