import * as S from "./styles";

export type GridProps = {
    columns: number;
    rows: number;
}

export default function Grid({columns, rows}: GridProps) {
    return (
        <S.GridWrapper>
            <S.GridDotsContainer
            style={{
                gridTemplateColumns: `repeat(${columns}, 12px)`,
                gridTemplateRows: `repeat(${rows}, 12px)`,
            }}
            >
                {Array.from({length: columns * rows}).map((_, index) => (
                    <S.GridDot key={index}/>
                ))}
            </S.GridDotsContainer>
        </S.GridWrapper>
    )
}
