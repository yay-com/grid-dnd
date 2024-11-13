import {styled} from "styled-components";

export const Button = styled.button`
    background: darkgray;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
    &:hover {
        background: grey;
    }
`;

export const Home = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 40px;
    padding: 20px;
`;

export const Example = styled.div`
    width: 100%;
    height: 100%;
    background: #4e664e;
    border-radius: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 2rem;
    color: white;
    font-weight: 600;
`;

export const Toolbar = styled.div`
display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
`;
