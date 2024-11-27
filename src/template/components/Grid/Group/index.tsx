import {GridContextType, GridGroup, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import {memo, useEffect, useMemo, useRef, useState} from "react";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";
import useSpaceInfo from "@hooks/useSpaceInfo";
import Items from "@components/Grid/Group/Items";
import Resize, {HandleKey} from "@components/Grid/Group/Resize";
import {useAspectRatioScaleRef} from "@components/FixedAspectRatioContainer/context";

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
        groups,
        currentlyDragging,
        currentlyOver,
        onChange,
        columns,
        rows,
        setCurrentlyDragging,
        setCurrentlyOver,
    } = useGridContext((state => state));
    const scaleRef = useAspectRatioScaleRef();
    const closestAvailableGridSpace = useClosestAvailableGridSpace();
    const spaceInfo = useSpaceInfo();

    const currentlyOverRef = useRef(currentlyOver);

    const startX = (x / columns) * 100;
    const startY = (y / rows) * 100;

    const widthPercentage = useMemo(() => (width / columns) * 100, [width, columns]);
    const heightPercentage = useMemo(() => (height / rows) * 100, [height, rows]);

    const [pos, setPos] = useState({
        x: startX,
        y: startY,
    })
    const [resizeAdjustment, setResizeAdjustment] = useState({
        width: 0,
        height: 0
    })

    const [mouseIsDown, setMouseIsDown] = useState(false);
    const [hasTransition, setHasTransition] = useState(false);
    const [dragOffset, setDragOffset] = useState({x: 0, y: 0});
    const [originalCoordinates, setOriginalCoordinates] = useState({x: 0, y: 0, width: 0, height: 0});
    const [isResizing, setIsResizing] = useState<HandleKey | null>(null);

    const isDragging = currentlyDragging?.group === index;
    const isBeingDraggedOver = currentlyOver?.group === index;

    const groupRef = useRef<HTMLDivElement>(null);
    const isDraggingRef = useRef(false);
    const isResizingRef = useRef<HandleKey | null>(isResizing);

    const visibleStartX = startX / 100;
    const visibleStartY = startY / 100;

    const transitionTime = 150;
    const transitionTimeSeconds = transitionTime / 1000;

    const translateValue = () => {
        if (isDragging) {
            return `translate(${pos.x}px, ${pos.y}px)`;
        }
        return "translate(0, 0)";
    };

    const onMouseDown = (e: MouseEvent) => {
        e.preventDefault();
        setMouseIsDown(true);

        const resizeHandle = (e.target as HTMLElement).dataset.resizeHandle as HandleKey | null;

        if (!!resizeHandle) {
            setIsResizing(resizeHandle);
            isResizingRef.current = resizeHandle;
            return true;
        }

        const offsetX = e.clientX - visibleStartX;
        const offsetY = e.clientY - visibleStartY;

        setDragOffset({
            x: offsetX,
            y: offsetY,
        });
    };

    const onMouseUp = () => {
        setPos({
            x: startX,
            y: startY
        })
        setResizeAdjustment({
            width: 0,
            height: 0
        })
        if (!mouseIsDown) return;

        if (isResizingRef.current) {
            onResize();
        } else if (isDraggingRef.current) {
            onDrop();
        }

        setHasTransition(true);
        setCurrentlyDragging(null);
        isDraggingRef.current = false;
        setMouseIsDown(false);
        setTimeout(() => {
            setHasTransition(false)
        }, transitionTime);

        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('mousemove', onMouseMove);
    };

    const onDrop = () => {
        if (!currentlyOverRef?.current) return;

        if (currentlyOverRef.current.group !== undefined && currentlyOverRef.current.itemIndex !== undefined) {
            onChange(groups.map(p => {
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
                width: currentlyOverRef.current.width || width,
                height: currentlyOverRef.current.height || height,
                x: currentlyOverRef?.current.x,
                y: currentlyOverRef?.current.y,
                groupIndex: index,
                resizeHandle: currentlyOverRef?.current.resize
            });

            if (!closestSpace) return;

            onChange(groups.map(p => {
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

    const onResize = () => {
        setIsResizing(null);
        onDrop();
        isResizingRef.current = null;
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

        if (isResizingRef.current) {
            setPos({
                x: 0,
                y: 0,
            })
        } else {
            setPos({
                x: newXCord,
                y: newYCord
            })
        }

        setOriginalCoordinates({
            x: centerOfGroupRectX,
            y: centerOfGroupRectY,
            width: groupRect.width,
            height: groupRect.height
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
            y: centerOfGroupRectY,
            width: groupRect.width,
            height: groupRect.height
        })

        window.removeEventListener('mousemove', onMouseMove);
    }

    const onDrag = (e: MouseEvent, overrideOriginalCoordinates?: {
        x: number,
        y: number,
        width: number,
        height: number
    }) => {
        if (isResizingRef.current) {
            return onResizeDrag(e, overrideOriginalCoordinates);
        }
        if (!isDraggingRef.current || !groupRef.current) return;

        const parentContainerWidth = dimensions?.width ? dimensions?.width : 0;
        const parentContainerHeight = dimensions?.height ? dimensions?.height : 0;

        const widthPerColumn = ((parentContainerWidth - 24 * scaleRef.current) - ((columns - 1) * 12 * scaleRef.current)) / columns;
        const heightPerColumn = ((parentContainerHeight - 24 * scaleRef.current) - ((rows - 1) * 12 * scaleRef.current)) / rows;

        const groupRect = groupRef.current?.getBoundingClientRect();
        const centerOfGroupRectX = groupRect.x + (groupRect.width / 2);
        const clientX = e.clientX;
        const clientY = e.clientY;

        const differenceInCoordinates = {
            x: clientX - (overrideOriginalCoordinates || originalCoordinates).x,
            y: clientY - (overrideOriginalCoordinates || originalCoordinates).y
        }

        setPos({
            x: differenceInCoordinates.x / scaleRef.current,
            y: differenceInCoordinates.y / scaleRef.current
        })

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

    const onResizeDrag = (e: MouseEvent, overrideOriginalCoordinates?: {
        x: number,
        y: number,
        width: number,
        height: number
    }) => {
        const groupRect = groupRef.current?.getBoundingClientRect();

        const usedCoordinates = overrideOriginalCoordinates || originalCoordinates;

        if (!groupRect) return;

        const parentContainerWidth = dimensions?.width ? dimensions?.width : 0;
        const parentContainerHeight = dimensions?.height ? dimensions?.height : 0;

        const widthPerColumn = ((parentContainerWidth - 24 * scaleRef.current) - ((columns - 1) * 12 * scaleRef.current)) / columns;
        const heightPerColumn = ((parentContainerHeight - 24 * scaleRef.current) - ((rows - 1) * 12 * scaleRef.current)) / rows;

        const clientX = e.clientX;
        const clientY = e.clientY;

        const minX = (dimensions.x - originalCoordinates.x) / scaleRef.current + originalCoordinates.width / 2 / scaleRef.current + 12;
        const maxX = (dimensions.x + dimensions.width - originalCoordinates.x) / scaleRef.current - originalCoordinates.width / 2 / scaleRef.current - 12;
        const minY = (dimensions.y - originalCoordinates.y) / scaleRef.current + originalCoordinates.height / 2 / scaleRef.current + 12;
        const maxY = (dimensions.y + dimensions.height - originalCoordinates.y) / scaleRef.current - originalCoordinates.height / 2 / scaleRef.current - 12;

        const differenceInCoordinates = {
            x: (clientX - (usedCoordinates.x - usedCoordinates.width / 2)) / scaleRef.current,
            y: (clientY - (usedCoordinates.y - usedCoordinates.height / 2)) / scaleRef.current
        }

        const south = (clientY - (usedCoordinates.y)) / scaleRef.current - usedCoordinates.height / 2 / scaleRef.current;
        const east = (clientX - (usedCoordinates.x)) / scaleRef.current - usedCoordinates.width / 2 / scaleRef.current;

        setResizeAdjustment({
            width: differenceInCoordinates.x,
            height: differenceInCoordinates.y
        })

        let widthMove = 0;
        let heightMove = 0;
        let xMove = 0;
        let yMove = 0;

        const minWidth = usedCoordinates.width / scaleRef.current - widthPerColumn / scaleRef.current;
        const minHeight = usedCoordinates.height / scaleRef.current - heightPerColumn / scaleRef.current;

        switch (isResizingRef.current) {
            case "e":
                widthMove = capValue(east, -minWidth, maxX)
                break;
            case "ne":
                widthMove = capValue(east, -minWidth, maxX);
                heightMove = capValue(-differenceInCoordinates.y, -minHeight, -minY);
                yMove = -heightMove;
                break;
            case "n":
                heightMove = capValue(-differenceInCoordinates.y, -minHeight, -minY);
                yMove = -heightMove;
                break;
            case "nw":
                widthMove = capValue(-differenceInCoordinates.x, -minWidth, -minX);
                xMove = -widthMove;
                heightMove = capValue(-differenceInCoordinates.y, -minHeight, -minY);
                yMove = -heightMove;
                break;
            case "w":
                widthMove = capValue(-differenceInCoordinates.x, -minWidth, -minX);
                xMove = -widthMove;
                break;
            case "sw":
                widthMove = capValue(-differenceInCoordinates.x, -minWidth, -minX);
                xMove = -widthMove;
                heightMove = capValue(south, -minHeight, maxY);
                break;
            case "s":
                heightMove = capValue(south, -minHeight, maxY);
                break;
            case "se":
                widthMove = capValue(east, -minWidth, maxX);
                heightMove = capValue(south, -minHeight, maxY);
                break;
        }

        setResizeAdjustment({
            width: widthMove,
            height: heightMove
        });

        setPos({
            x: xMove,
            y: yMove
        });

        const newX = x + Math.round(xMove * scaleRef.current / widthPerColumn);
        const newY = y + Math.round(yMove * scaleRef.current / heightPerColumn);
        const newWidth = capValue(width + Math.round(widthMove * scaleRef.current / widthPerColumn), 1, columns - newX);
        const newHeight = capValue(height + Math.round(heightMove * scaleRef.current / heightPerColumn), 1, rows - newY);

        const newCurrentlyOver = {
            x: newX,
            y: newY,
            width: newWidth,
            height: newHeight,
            resize: isResizingRef?.current || undefined
        }

        setCurrentlyOver(newCurrentlyOver);
        currentlyOverRef.current = newCurrentlyOver;
    }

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
            document.body.style.pointerEvents = 'auto';
        };
    }, [isDragging, dragOffset, mouseIsDown, isResizing]);

    const groupStyle = useMemo(() => ({
        width: `calc(${widthPercentage}% - 12px - ${width * 12 / columns}px + ${resizeAdjustment.width}px)`,
        left: `calc(${startX}% + 12px - ${x * 12 / columns}px)`,
        height: `calc(${heightPercentage}% - 12px - ${height * 12 / rows}px + ${resizeAdjustment.height}px)`,
        top: `calc(${startY}% + 12px - ${y * 12 / rows}px)`,
        transform: translateValue(),
        transition: hasTransition
            ? `${transitionTimeSeconds}s ease-out`
            : `box-shadow ${transitionTimeSeconds}s ease-out, outline-color ${transitionTimeSeconds}s ease-out`,
    }), [
        widthPercentage, heightPercentage, resizeAdjustment, startX, startY,
        width, x, columns, height, y, rows, translateValue, hasTransition,
        transitionTimeSeconds
    ]);

    return (
        <S.Group
            ref={groupRef}
            onMouseDown={onMouseDown as unknown as undefined}
            style={groupStyle}
            $isDragging={isDragging}
            $draggedOver={isBeingDraggedOver}
            $isGrouped={items.length > 1}
        >
            <S.Clip>
                <Items
                    items={items}
                    index={index}
                    isBeingDraggedOver={isBeingDraggedOver}
                    {...isBeingDraggedOver ? {
                        currentlyDragging,
                        currentlyOver,
                        groups
                    } : {}}
                />
            </S.Clip>
            <Resize active={isResizing}/>
        </S.Group>
    );
}

export default memo(Group, (prevProps, nextProps) => {
    const dimensionsMatch = prevProps.dimensions.width === nextProps.dimensions.width && prevProps.dimensions.height === nextProps.dimensions.height && prevProps.dimensions.x === nextProps.dimensions.x && prevProps.dimensions.y === nextProps.dimensions.y;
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
