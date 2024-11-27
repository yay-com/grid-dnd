import {useColumnsSelector, useRowsSelector} from "@components/Grid/context";
import * as S from "./styles";
import {memo} from "react";

const GridDots = () => {
    const columns = useColumnsSelector();
    const rows = useRowsSelector();

    return (
        <S.GridDotContainer
            style={{
                gridTemplateColumns: `repeat(${columns + 1}, 12px)`,
                gridTemplateRows: `repeat(${rows + 1}, 12px)`,
            }}
        >
            {Array.from({length: (columns + 1) * (rows + 1)}).map((_, index) => (
                <S.GridDot key={index}/>
            ))}
        </S.GridDotContainer>
    )
}

const GridBox = ({index}: {
    index: number;
}) => {
    return (
        <S.GridBox
        />
    )
}

const GridBoxes = () => {
    const columns = useColumnsSelector();
    const rows = useRowsSelector();

    return (
        <S.GridBoxContainer
            style={{
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, 1fr)`,
            }}
        >
            {Array.from({length: (columns) * (rows)}).map((_, index) => (
                <GridBox index={index} key={index}/>
            ))}
        </S.GridBoxContainer>
    )
}

const GridBackground = () => {
    return (
        <>
            <GridDots/>
            <GridBoxes/>
        </>
    )
}

type GridBackgroundProps = {
    columns: number;
    rows: number;
}

export default memo(GridBackground, (prevProps: GridBackgroundProps, nextProps: GridBackgroundProps) => {
    return prevProps.columns === nextProps.columns && prevProps.rows === nextProps.rows;
});
