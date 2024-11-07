import {GridGroup, useGridContext, useGridSpaceAvailable} from "@components/Grid/context";
import * as S from "./styles";
import {useEffect, useRef, useState} from "react";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";

type GroupProps = {
    containerRef: React.RefObject<HTMLDivElement>
} & GridGroup;

export default function Group({
                                  index,
                                  items,
                                  x,
                                  y,
                                  width,
                                  height,
                                  containerRef,
                              }: GroupProps) {
    const {columns, rows, currentlyDragging, setCurrentlyDragging, currentlyOver} = useGridContext();
    const {scale, contentPosition} = useAspectRatioContext();

    const spaceAvailable = useGridSpaceAvailable();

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

    const parentContainer = containerRef?.current;
    const parentBoundingRect = parentContainer?.getBoundingClientRect();
    const parentContainerWidth = parentBoundingRect?.width ? parentBoundingRect?.width - 24 : 0;
    const parentContainerHeight = parentBoundingRect?.height ? parentBoundingRect?.height - 24 : 0;

    const widthPercentage = (width / columns) * 100;
    const heightPercentage = (height / rows) * 100;

    const visibleStartX = (startX / 100) * (parentContainerWidth / scale) + (startX / 6 * scale);
    const visibleStartY = (startY / 100) * (parentContainerHeight / scale) + (startY / 6 * scale);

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

            if (!currentlyOver) return;

            const {x, y} = currentlyOver;

            console.log(x, y)

        }
    };

    const translateValue = () => {
        if (isDragging) {
            return `translate(${xPos}px, ${yPos}px)`;
        }

        return `translate(${visibleStartX}px, ${visibleStartY}px)`;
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
        const onDrag = (e: MouseEvent) => {
            if (!isDragging || !groupRef.current) return;

            setXPos(((e.clientX - contentPosition.x) / scale) - 24 - dragOffset.x);
            setYPos(((e.clientY - contentPosition.y) / scale) - 24 - dragOffset.y);
        };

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
                width: `calc(${widthPercentage}% + ${12 * scale}px)`,
                height: `calc(${heightPercentage}% + ${12 * scale}px)`,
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
