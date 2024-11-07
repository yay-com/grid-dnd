import * as S from "./styles";
import {useRef, useState} from "react";
import {GridContextType, GridGroup, GridProvider} from "@components/Grid/context";
import Group from "@components/Grid/Group";

export type GridProps = {
    columns: number;
    rows: number;
    groups: GridGroup[],
    onChange: (items: GridGroup[]) => void
}

export default function Grid({columns, rows, groups, onChange}: GridProps) {
    const [currentlyOver, setCurrentlyOver] = useState<GridContextType['currentlyOver']>(null);
    const [currentlyDragging, setCurrentlyDragging] = useState<GridContextType['currentlyDragging']>(null);

    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <GridProvider currentlyOver={currentlyOver} currentlyDragging={currentlyDragging} groups={groups}
                      columns={columns} rows={rows} setCurrentlyDragging={setCurrentlyDragging}
                      setCurrentlyOver={setCurrentlyOver}>
            <S.GridWrapper>
                <S.GridContainer ref={containerRef}>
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
                    {groups.map((group) => (
                        <Group {...group} containerRef={containerRef} key={group.index}/>
                    ))}
                </S.GridContainer>
            </S.GridWrapper>
        </GridProvider>
    )
}
