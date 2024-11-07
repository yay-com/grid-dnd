import * as S from "./styles";
import {useRef, useState} from "react";
import {GridContextType, GridGroup, GridProvider} from "@components/Grid/context";
import Group from "@components/Grid/Group";
import GridBackground from "@components/Grid/GridBackground";
import DropPreview from "@components/Grid/DropPreview";

export type GridProps = {
    columns: number;
    rows: number;
    groups: GridGroup[],
    onChange: React.Dispatch<React.SetStateAction<GridGroup[]>>
}

export default function Grid({columns, rows, groups, onChange}: GridProps) {
    const [currentlyOver, setCurrentlyOver] = useState<GridContextType['currentlyOver']>(null);
    const [currentlyDragging, setCurrentlyDragging] = useState<GridContextType['currentlyDragging']>(null);

    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <GridProvider currentlyOver={currentlyOver} currentlyDragging={currentlyDragging} groups={groups}
                      columns={columns} rows={rows} setCurrentlyDragging={setCurrentlyDragging}
                      setCurrentlyOver={setCurrentlyOver} onChange={onChange}>
            <S.GridWrapper>
                <S.GridContainer ref={containerRef}>
                    <GridBackground/>
                    <DropPreview containerRef={containerRef}/>
                    {groups.map((group) => (
                        <Group {...group} containerRef={containerRef} key={group.index}/>
                    ))}
                </S.GridContainer>
            </S.GridWrapper>
        </GridProvider>
    )
}
