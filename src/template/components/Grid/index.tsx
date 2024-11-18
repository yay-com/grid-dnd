import * as S from "./styles";
import {useEffect, useRef, useState} from "react";
import GridProvider, {GridContextType, GridGroup} from "@components/Grid/context";
import Group from "@components/Grid/Group";
import GridBackground from "@components/Grid/GridBackground";
import DropPreview from "@components/Grid/DropPreview";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";

export type GridProps = {
    columns: number;
    rows: number;
    groups: GridGroup[],
    onChange: React.Dispatch<React.SetStateAction<GridGroup[]>>,
    allowDragOutside?: boolean
}

export default function Grid({columns, rows, groups, onChange, allowDragOutside}: GridProps) {
    const [currentlyOver, setCurrentlyOver] = useState<GridContextType['currentlyOver']>(null);
    const [currentlyDragging, setCurrentlyDragging] = useState<GridContextType['currentlyDragging']>(null);
    const [dimensions, setDimensions] = useState({width: 0, height: 0, x: 0, y: 0});
    const {scale, contentPosition} = useAspectRatioContext();

    const containerRef = useRef<HTMLDivElement>(null);

    const updateDimensions = () => {
        const parentContainer = containerRef.current;

        if (!parentContainer) return;
        const {width, height, x, y} = parentContainer.getBoundingClientRect();
        setDimensions({width, height, x, y});
    };

    useEffect(() => {
        updateDimensions();
    }, [scale, contentPosition])

    return (
        <GridProvider currentlyOver={currentlyOver} currentlyDragging={currentlyDragging} groups={groups}
                      columns={columns} rows={rows} setCurrentlyDragging={setCurrentlyDragging}
                      setCurrentlyOver={setCurrentlyOver} onChange={onChange} allowDragOutside={allowDragOutside}>
            <S.GridWrapper>
                <S.GridContainer ref={containerRef}>
                    <GridBackground columns={columns} rows={rows}/>
                    <DropPreview dimensions={dimensions}/>
                    {groups.map((group) => (
                        <Group {...group} dimensions={dimensions} key={group.index}/>
                    ))}
                </S.GridContainer>
            </S.GridWrapper>
        </GridProvider>
    )
}
