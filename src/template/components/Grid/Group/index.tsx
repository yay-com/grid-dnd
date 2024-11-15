import {GridContextType, GridGroup, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import {memo, useEffect, useRef, useState} from "react";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";
import useSpaceInfo from "@hooks/useSpaceInfo";
import Items from "@components/Grid/Group/Items";


type GroupProps = {
    dimensions: {
        width: number,
        height: number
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

    const mouseDownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const groupRef = useRef<HTMLDivElement>(null);

    const isDragging = currentlyDragging?.group === index;
    const isBeingDraggedOver = currentlyOver?.group === index;

    const parentContainerWidth = dimensions?.width ? dimensions?.width : 0;
    const parentContainerHeight = dimensions?.height ? dimensions?.height : 0;

    const widthPerColumn = ((parentContainerWidth - 24 * scaleRef.current) - ((columns - 1) * 12 * scaleRef.current)) / columns;
    const heightPerColumn = ((parentContainerHeight - 24 * scaleRef.current) - ((rows - 1) * 12 * scaleRef.current)) / rows;

    const widthPercentage = (width / columns) * 100;
    const heightPercentage = (height / rows) * 100;

    const visibleStartX = startX / 100;
    const visibleStartY = startY / 100;

    const translateValue = () => {
        if (isDragging) {
            return `translate(${xPos}px, ${yPos}px)`;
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

        if (mouseDownTimeout.current) {
            clearTimeout(mouseDownTimeout.current);
        }

        setHasTransition(true);
        setCurrentlyDragging(null);
        setMouseIsDown(false);
        setTimeout(() => setHasTransition(false), 200);

        onDrop();

        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('mousemove', onMouseMove);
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
        })

        setHasTransition(true);
        setTimeout(() => {
            setHasTransition(false);
        }, 200);

        setTimeout(() => setCurrentlyDragging({
            group: index,
            item: items.length === 1 ? items[0].index : undefined
        }), 1);

        window.removeEventListener('mousemove', onMouseMove);
    }

    const onDrag = (e: MouseEvent) => {
        if (!isDragging || !groupRef.current) return;

        const groupRect = groupRef.current?.getBoundingClientRect();
        const centerOfGroupRectX = groupRect.x + (groupRect.width / 2);
        const centerOfGroupRectY = groupRect.y + (groupRect.height / 2);
        const clientX = e.clientX;
        const clientY = e.clientY;

        const differenceInCoordinates = {
            x: clientX - originalCoordinates.x,
            y: clientY - originalCoordinates.y
        }

        console.log(xPos, differenceInCoordinates.x)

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
            let itemIndex = totalItemsInNewGroup - 1;

            const targetDiv = document.querySelector(`[data-items="${spaceTakenBy.index}"]`);

            if (targetDiv) {
                const targetGroupRect = targetDiv.getBoundingClientRect();

                const targetGroupRectX = targetGroupRect.x;
                const xInGroup = centerOfGroupRectX - targetGroupRectX;

                itemIndex = Math.max(0, Math.min(Math.floor(xInGroup / (targetGroupRect.width / totalItemsInNewGroup)), totalItemsInNewGroup - 1));
            }

            if (spaceTakenBy.index === currentlyOverRef.current?.group && currentlyOverRef.current?.itemIndex === itemIndex) {
                return;
            }

            newCurrentlyOver = {
                ...newCurrentlyOver,
                group: spaceTakenBy.index,
                itemIndex: itemIndex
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
                transition: hasTransition ? 'transform 0.15s ease-out, box-shadow 0.15s ease-out, top 0.15s ease-out, left 0.15s ease-out, outline-color .15s ease-out' : 'box-shadow 0.15s ease-out, outline-color .15s ease-out',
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
