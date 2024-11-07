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
    const {columns, currentlyOver} = useGridContext();
    const row = Math.floor(index / columns);
    const column = index % columns;

    const isOverBox = currentlyOver ? (currentlyOver.x === column) && (currentlyOver.y === row) : false;

    return (
        <S.GridBox
            style={{
                background: isOverBox ? "red" : "#e7e1e1",
            }}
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
