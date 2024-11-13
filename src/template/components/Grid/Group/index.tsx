import {GridGroup, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import {useEffect, useRef, useState} from "react";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";


type GroupProps = {
    dimensions: {
        width: number,
        height: number
    }
} & GridGroup;

export default function Group({
                                  index,
                                  items,
                                  x,
                                  y,
                                  width,
                                  height,
                                  dimensions
                              }: GroupProps) {
    const {
        columns,
        rows,
        currentlyDragging,
        currentlyOver,
        setCurrentlyDragging,
        setCurrentlyOver,
        onChange,
    } = useGridContext();
    const {scale, contentPosition} = useAspectRatioContext();
    const closestAvailableGridSpace = useClosestAvailableGridSpace();

    const currentlyOverRef = useRef(currentlyOver);

    const startX = (x / columns) * 100;
    const startY = (y / rows) * 100;

    const [xPos, setXPos] = useState(startX);
    const [yPos, setYPos] = useState(startY);
    const [mouseIsDown, setMouseIsDown] = useState(false);
    const [hasTransition, setHasTransition] = useState(false);
    const [dragOffset, setDragOffset] = useState({x: 0, y: 0});

    const mouseDownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const groupRef = useRef<HTMLDivElement>(null);

    const isDragging = currentlyDragging?.group === index;

    const parentContainerWidth = dimensions?.width ? dimensions?.width : 0;
    const parentContainerHeight = dimensions?.height ? dimensions?.height : 0;

    const widthPercentage = (width / columns) * 100;
    const heightPercentage = (height / rows) * 100;

    const visibleStartX = ((startX / 100) * ((parentContainerWidth / scale) - 12) + 12);
    const visibleStartY = ((startY / 100) * ((parentContainerHeight / scale) - 12)) + 12;

    const onMouseMove = (e: MouseEvent) => {
        if (!mouseIsDown) return;

        setXPos(((e.clientX - contentPosition.x) / scale) - 24 - dragOffset.x);
        setYPos(((e.clientY - contentPosition.y) / scale) - 24 - dragOffset.y);

        setTimeout(() => setCurrentlyDragging({
            group: index
        }), 1);

        window.removeEventListener('mousemove', onMouseMove);
    }

    const onMouseDown = (e: MouseEvent) => {
        setMouseIsDown(true);

        setDragOffset({
            x: ((e.clientX - contentPosition.x) / scale) - 24 - visibleStartX,
            y: ((e.clientY - contentPosition.y) / scale) - 24 - visibleStartY,
        })

        // Enables dragging after holding down for 100ms
        // mouseDownTimeout.current = setTimeout(() => {
        //     setHasTransition(true);
        //     setCurrentlyDragging({
        //         group: index
        //     });
        //     setXPos((e.clientX / scale) + (contentPosition.x / scale) - dragOffset.x);
        //
        //
        //     setYPos((e.clientY) - dragOffset.y + s(contentPosition.y * scale));
        // }, 100);
    };

    const onMouseUp = () => {
        if (mouseIsDown) {
            if (mouseDownTimeout.current) {
                clearTimeout(mouseDownTimeout.current);
            }

            setHasTransition(true);
            setCurrentlyDragging(null);
            setMouseIsDown(false);
            setXPos(startX);
            setYPos(startY);
            setTimeout(() => setHasTransition(false), 200);

            onDrop();
        } else {
            setXPos(startX);
            setYPos(startY);
        }
    };

    const translateValue = () => {
        if (isDragging) {
            return `translate(${xPos}px, ${yPos}px)`;
        }

        return `translate(${visibleStartX}px, ${visibleStartY}px)`;
    };

    const onDrop = () => {
        if (!currentlyOverRef?.current) return;
        const closestSpace = closestAvailableGridSpace({
            width,
            height,
            x: currentlyOverRef?.current.x,
            y: currentlyOverRef?.current.y,
            groupIndex: index
        });

        if (!closestSpace) return;

        onChange((prev) => prev.map(p => {
            if (p.index !== index) return p;
            return ({
                ...p,
                x: closestSpace.x,
                y: closestSpace.y,
                width: closestSpace.width,
                height: closestSpace.height
            })
        }))

        setCurrentlyOver(null);
        currentlyOverRef.current = null;
    }

    const onDrag = (e: MouseEvent) => {
        if (!isDragging || !groupRef.current) return;

        setXPos(((e.clientX - contentPosition.x) / scale) - 24 - dragOffset.x);
        setYPos(((e.clientY - contentPosition.y) / scale) - 24 - dragOffset.y);

        const groupRect = groupRef.current.getBoundingClientRect();

        const groupCenterX = groupRect.left + groupRect.width / 4;
        const groupCenterY = groupRect.top + groupRect.height / 5;
        const groupCenterXAdjustedForContent = groupCenterX - contentPosition.x;
        const groupCenterYAdjustedForContent = groupCenterY - contentPosition.y;
        const closestX = Math.floor(groupCenterXAdjustedForContent / parentContainerWidth * columns);
        const closestY = Math.floor(groupCenterYAdjustedForContent / parentContainerHeight * rows);

        currentlyOverRef.current = {
            ...currentlyOverRef.current,
            x: closestX,
            y: closestY
        }

        setCurrentlyOver(prev => ({
            ...prev,
            x: closestX,
            y: closestY
        }))
    };

    useEffect(() => {
        if (mouseIsDown) {
            window.addEventListener('mouseup', onMouseUp);
            window.addEventListener('mousemove', onMouseMove);
        } else {
            window.removeEventListener('mouseup', onMouseUp);
            window.removeEventListener('mousemove', onMouseMove);
        }

        return () => {
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, [mouseIsDown]);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', onDrag);
            document.body.style.pointerEvents = 'none';
        } else {
            window.removeEventListener('mousemove', onDrag);
            document.body.style.pointerEvents = 'auto';
        }

        return () => {
            window.removeEventListener('mousemove', onDrag);
        };
    }, [isDragging, dragOffset, contentPosition, scale]);

    return (
        <S.Group
            ref={groupRef}
            onMouseDown={onMouseDown as unknown as undefined}
            style={{
                transform: translateValue(),
                width: `calc(${widthPercentage}% - 13px)`,
                height: `calc(${heightPercentage}% - 13px)`,
                position: 'absolute',
                transition: hasTransition ? 'transform 0.15s ease-out, box-shadow 0.15s ease-out' : 'box-shadow 0.15s ease-out',
            }}
            $isDragging={isDragging}
        >
            {/*{items.map((item) => (*/}
            {/*    <Item {...item} key={item.index}/>*/}
            {/*))}*/}
            <div>

            </div>
        </S.Group>
    );
}
