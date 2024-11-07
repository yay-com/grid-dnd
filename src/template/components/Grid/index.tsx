import * as S from "./styles";
import {useEffect, useRef, useState} from "react";
import {GridContextType, GridGroup, GridProvider} from "@components/Grid/context";
import Group from "@components/Grid/Group";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";
import GridBackground from "@components/Grid/GridBackground";
import DropPreview from "@components/Grid/DropPreview";

export type GridProps = {
    columns: number;
    rows: number;
    groups: GridGroup[],
    onChange: (items: GridGroup[]) => void
}

export default function Grid({columns, rows, groups, onChange}: GridProps) {
    const {scale} = useAspectRatioContext();
    const [currentlyOver, setCurrentlyOver] = useState<GridContextType['currentlyOver']>(null);
    const [currentlyDragging, setCurrentlyDragging] = useState<GridContextType['currentlyDragging']>(null);

    const currentlyOverRef = useRef<GridContextType['currentlyOver']>(currentlyOver);

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        currentlyOverRef.current = currentlyOver;
    }, [currentlyOver]);

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        const onMouseMove = (event: MouseEvent) => {
            const mouseX = event.clientX - container.getBoundingClientRect().left;
            const mouseY = event.clientY - container.getBoundingClientRect().top;

            const containerWidth = container.offsetWidth;
            const containerHeight = container.offsetHeight;

            const adjustedContainerWidth = containerWidth * scale;
            const adjustedContainerHeight = containerHeight * scale;

            const x = Math.floor(mouseX / adjustedContainerWidth * columns);
            const y = Math.floor(mouseY / adjustedContainerHeight * rows);

            if (currentlyOverRef?.current?.x === x && currentlyOverRef?.current?.y === y) return;

            setCurrentlyOver(prev => ({
                ...prev,
                x: Math.floor(mouseX / adjustedContainerWidth * columns),
                y: Math.floor(mouseY / adjustedContainerHeight * rows),
            }))
        }

        const onMouseLeave = () => {
            setCurrentlyOver(null);
        }

        window.addEventListener('mousemove', onMouseMove);
        container.addEventListener('mouseleave', onMouseLeave);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            container.removeEventListener('mouseleave', onMouseLeave);
        }
    }, [scale]);

    return (
        <GridProvider currentlyOver={currentlyOver} currentlyDragging={currentlyDragging} groups={groups}
                      columns={columns} rows={rows} setCurrentlyDragging={setCurrentlyDragging}
                      setCurrentlyOver={setCurrentlyOver}>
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
