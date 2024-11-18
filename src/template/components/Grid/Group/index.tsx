import {GridContextType, GridGroup, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import {memo, useEffect, useRef, useState} from "react";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";
import useSpaceInfo from "@hooks/useSpaceInfo";
import Items from "@components/Grid/Group/Items";

const capValue = (value: number, min: number, max: number) => {
    return Math.max(min, Math.min(max, value));
}

type GroupProps = {
    dimensions: {
        width: number,
        height: number,
        x: number,
        y: number,
    }
} & GridGroup;

const Group = ({
                   index,
                   items,
                   x,
                   y,
                   width,
                   height,
                   dimensions
               }: GroupProps) => {
    const {
        columns,
        rows,
        currentlyDragging,
        currentlyOver,
        setCurrentlyDragging,
        setCurrentlyOver,
        onChange,
        allowDragOutside
    } = useGridContext();
    const {scaleRef} = useAspectRatioContext();
    const closestAvailableGridSpace = useClosestAvailableGridSpace();
    const spaceInfo = useSpaceInfo();

    const currentlyOverRef = useRef(currentlyOver);

    const startX = (x / columns) * 100;
    const startY = (y / rows) * 100;

    const [xPos, setXPos] = useState(startX);
    const [yPos, setYPos] = useState(startY);
    const [mouseIsDown, setMouseIsDown] = useState(false);
    const [hasTransition, setHasTransition] = useState(false);
    const [dragOffset, setDragOffset] = useState({x: 0, y: 0});
    const [originalCoordinates, setOriginalCoordinates] = useState({x: 0, y: 0});

    const isDragging = currentlyDragging?.group === index;
    const isBeingDraggedOver = currentlyOver?.group === index;

    const groupRef = useRef<HTMLDivElement>(null);
    const isDraggingRef = useRef(false);

    const parentContainerWidth = dimensions?.width ? dimensions?.width : 0;
    const parentContainerHeight = dimensions?.height ? dimensions?.height : 0;

    const widthPerColumn = ((parentContainerWidth - 24 * scaleRef.current) - ((columns - 1) * 12 * scaleRef.current)) / columns;
    const heightPerColumn = ((parentContainerHeight - 24 * scaleRef.current) - ((rows - 1) * 12 * scaleRef.current)) / rows;

    const widthPercentage = (width / columns) * 100;
    const heightPercentage = (height / rows) * 100;

    const visibleStartX = startX / 100;
    const visibleStartY = startY / 100;

    const transitionTime = 150;
    const transitionTimeSeconds = transitionTime / 1000;

    const translateValue = () => {
        if (isDragging) {
            if (allowDragOutside) {
                return `translate(${xPos}px, ${yPos}px)`;
            }
            const groupRect = groupRef.current?.getBoundingClientRect() as DOMRect;
            const maxX = parentContainerWidth - 24 - groupRect.width;
            const maxY = parentContainerHeight - 24 - groupRect.height;
            const originalX = originalCoordinates.x - dimensions.x - (groupRect.width / 2) - 12;
            const originalY = originalCoordinates.y - dimensions.y - (groupRect.height / 2) - 12;
            const maxXFromOriginal = maxX - originalX;
            const maxYFromOriginal = maxY - originalY;
            const minXFromOriginal = 0 - originalX;
            const minYFromOriginal = 0 - originalY;
            const cappedX = capValue(xPos, minXFromOriginal / scaleRef.current, maxXFromOriginal / scaleRef.current);
            const cappedY = capValue(yPos, minYFromOriginal / scaleRef.current, maxYFromOriginal / scaleRef.current);
            return `translate(${cappedX}px, ${cappedY}px)`;
        }
        return "translate(0, 0)";

    };

    const onMouseDown = (e: MouseEvent) => {
        e.preventDefault();
        setMouseIsDown(true);

        const offsetX = e.clientX - visibleStartX;
        const offsetY = e.clientY - visibleStartY;

        setDragOffset({
            x: offsetX,
            y: offsetY,
        });
    };

    const onMouseUp = () => {
        setXPos(startX);
        setYPos(startY);
        if (!mouseIsDown) return;

        setHasTransition(true);
        setCurrentlyDragging(null);
        isDraggingRef.current = false;
        setMouseIsDown(false);
        setTimeout(() => {
            setHasTransition(false)
        }, transitionTime);

        onDrop();

        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('mousemove', onMouseMove);
    };

    const onDrop = () => {
        if (!currentlyOverRef?.current) return;

        if (currentlyOverRef.current.group !== undefined && currentlyOverRef.current.itemIndex !== undefined) {
            onChange((prev) => prev.map(p => {
                if (!currentlyOverRef.current) return p;

                // New group
                if (p.index === currentlyOverRef.current.group) {
                    return ({
                        ...p,
                        items: [
                            ...p.items.slice(0, currentlyOverRef.current.itemIndex),
                            ...items,
                            ...p.items.slice(currentlyOverRef.current.itemIndex)
                        ]
                    })
                }
                return p;
            }).filter(p => p.index !== index))
        } else {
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
        }

        setCurrentlyOver(null);
        currentlyOverRef.current = null;
    }

    const onMouseMove = (e: MouseEvent) => {
        if (!mouseIsDown || !groupRef.current) return;

        const groupRect = groupRef.current?.getBoundingClientRect();
        const centerOfGroupRectX = groupRect.x + (groupRect.width / 2);
        const centerOfGroupRectY = groupRect.y + (groupRect.height / 2);
        const clientX = e.clientX;
        const clientY = e.clientY;

        const newXCord = (clientX - centerOfGroupRectX) / scaleRef.current;
        const newYCord = (clientY - centerOfGroupRectY) / scaleRef.current;

        setXPos(newXCord);
        setYPos(newYCord);

        setOriginalCoordinates({
            x: centerOfGroupRectX,
            y: centerOfGroupRectY
        });

        setHasTransition(true);
        setTimeout(() => {
            if (!isDraggingRef.current) return;
            setHasTransition(false);
        }, transitionTime);

        isDraggingRef.current = true;
        setCurrentlyDragging({
            group: index,
            item: items.length === 1 ? items[0].index : undefined
        });

        onDrag(e, {
            x: centerOfGroupRectX,
            y: centerOfGroupRectY
        })

        window.removeEventListener('mousemove', onMouseMove);
    }

    const onDrag = (e: MouseEvent, overrideOriginalCoordinates?: { x: number, y: number }) => {
        if (!isDraggingRef.current || !groupRef.current) return;

        const groupRect = groupRef.current?.getBoundingClientRect();
        const centerOfGroupRectX = groupRect.x + (groupRect.width / 2);
        const clientX = e.clientX;
        const clientY = e.clientY;

        const differenceInCoordinates = {
            x: clientX - (overrideOriginalCoordinates || originalCoordinates).x,
            y: clientY - (overrideOriginalCoordinates || originalCoordinates).y
        }

        setXPos(differenceInCoordinates.x / scaleRef.current);
        setYPos(differenceInCoordinates.y / scaleRef.current);

        const newX = x + Math.round(differenceInCoordinates.x / widthPerColumn);
        const newY = y + Math.round(differenceInCoordinates.y / heightPerColumn);

        let newCurrentlyOver: GridContextType['currentlyOver'] = {
            x: newX,
            y: newY
        }

        const spaceTakenBy = spaceInfo({
            width,
            height,
            x: newX,
            y: newY,
            groupIndex: index
        });


        if (spaceTakenBy) {
            const totalItemsInNewGroup = spaceTakenBy.items.length + items.length;
            let itemIndex = -1;

            const targetDiv = document.querySelector(`[data-items="${spaceTakenBy.index}"]`);

            if (targetDiv) {
                const targetGroupRect = targetDiv.getBoundingClientRect();

                const targetGroupRectX = targetGroupRect.x;
                const xInGroup = centerOfGroupRectX - targetGroupRectX;

                itemIndex = Math.max(0, Math.min(Math.floor(xInGroup / (targetGroupRect.width / totalItemsInNewGroup)), spaceTakenBy.items.length));
            }

            if (spaceTakenBy.index === currentlyOverRef.current?.group && currentlyOverRef.current?.itemIndex === itemIndex) {
                return;
            }

            if (itemIndex !== -1) {
                newCurrentlyOver = {
                    ...newCurrentlyOver,
                    group: spaceTakenBy.index,
                    itemIndex: itemIndex
                }
            }
        } else if ((newCurrentlyOver.x === currentlyOverRef.current?.x) && (newCurrentlyOver.y === currentlyOverRef.current?.y)) {
            return;
        }

        currentlyOverRef.current = newCurrentlyOver;

        setCurrentlyOver(newCurrentlyOver);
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
    }, [isDragging, dragOffset, mouseIsDown]);

    return (
        <S.Group
            ref={groupRef}
            onMouseDown={onMouseDown as unknown as undefined}
            style={{
                width: `calc(${widthPercentage}% - 12px - ${width * 12 / columns}px)`,
                left: `calc(${startX}% + 12px - ${x * 12 / columns}px)`,

                height: `calc(${heightPercentage}% - 12px - ${height * 12 / rows}px)`,
                top: `calc(${startY}% + 12px - ${y * 12 / rows}px)`,

                transform: translateValue(),
                transition: hasTransition ? `transform ${transitionTimeSeconds}s ease-out, box-shadow ${transitionTimeSeconds}s ease-out, top ${transitionTimeSeconds}s ease-out, left ${transitionTimeSeconds}s ease-out, outline-color ${transitionTimeSeconds}s ease-out, opacity ${transitionTimeSeconds}s ease-out` : `box-shadow ${transitionTimeSeconds}s ease-out, outline-color ${transitionTimeSeconds}s ease-out`,
            }}
            $isDragging={isDragging}
            $draggedOver={isBeingDraggedOver}
            $isGrouped={items.length > 1}
        >
            <Items items={items} index={index} isBeingDraggedOver={isBeingDraggedOver}/>
        </S.Group>
    );
}

export default memo(Group, (prevProps, nextProps) => {
    const dimensionsMatch = prevProps.dimensions.width === nextProps.dimensions.width && prevProps.dimensions.height === nextProps.dimensions.height;
    const itemsMatch = prevProps.items.length === nextProps.items.length && prevProps.items.every((item, index) => {
        return item.index === nextProps.items[index].index;
    }, prevProps.items);
    const xMatch = prevProps.x === nextProps.x;
    const yMatch = prevProps.y === nextProps.y;
    const widthMatch = prevProps.width === nextProps.width;
    const heightMatch = prevProps.height === nextProps.height;
    const indexMatch = prevProps.index === nextProps.index;

    return dimensionsMatch && itemsMatch && xMatch && yMatch && widthMatch && heightMatch && indexMatch;
});
