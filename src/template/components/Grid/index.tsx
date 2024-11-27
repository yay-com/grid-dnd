import * as S from "./styles";
import {useEffect, useRef, useState} from "react";
import Group from "@components/Grid/Group";
import GridBackground from "@components/Grid/GridBackground";
import DropPreview from "@components/Grid/DropPreview";
import {useAspectRatioContentPosition, useAspectRatioScale} from "@components/FixedAspectRatioContainer/context";
import {useColumnsSelector, useGroupsSelector, useRowsSelector} from "@components/Grid/context";

export default function Grid() {
    const groups = useGroupsSelector();
    const columns = useColumnsSelector();
    const rows = useRowsSelector();
    const [dimensions, setDimensions] = useState({width: 0, height: 0, x: 0, y: 0});
    const scale = useAspectRatioScale();
    const contentPosition = useAspectRatioContentPosition();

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
        <S.GridWrapper>
            <S.GridContainer ref={containerRef}>
                <GridBackground columns={columns} rows={rows}/>
                <DropPreview dimensions={dimensions}/>
                {groups.map((group) => (
                    <Group {...group} dimensions={dimensions} key={group.index}/>
                ))}
            </S.GridContainer>
        </S.GridWrapper>
    )
}
