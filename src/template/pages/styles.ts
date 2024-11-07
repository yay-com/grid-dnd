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
    position: fixed;
    top: 0;
    right: 0;
`;

export const Home = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    gap: 40px;
`;

export const Example = styled.div`
    width: 100%;
    height: 100%;
    background: green;
    border-radius: 5px;
`;
