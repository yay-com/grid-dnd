import {useGridContext} from "@components/Grid/context";
import * as S from "./styles";

const GridDots = () => {
    const {columns, rows} = useGridContext();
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
    const {columns, rows} = useGridContext();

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

export default function GridBackground() {
    return (
        <>
            <GridBoxes/>
            <GridDots/>
        </>
    )
}
