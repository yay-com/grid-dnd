import * as S from "./styles";
import {useGridContext} from "@components/Grid/context";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";

export default function DropPreview({
                                        containerRef
                                    }: {
    containerRef: React.RefObject<HTMLDivElement>
}) {
    const {scale} = useAspectRatioContext();
    const {currentlyOver, currentlyDragging, groups, columns, rows} = useGridContext();

    const closestAvailableGridSpace = useClosestAvailableGridSpace();


    const group = groups.find(({index}) => index === currentlyDragging?.group);

    if (!currentlyOver || !currentlyDragging || !group) return null;

    const closestSpace = closestAvailableGridSpace({
        width: group.width,
        height: group.height,
        x: currentlyOver.x,
        y: currentlyOver.y,
        groupIndex: group.index
    });

    if (!closestSpace) return;

    const {width, height, x, y} = closestSpace;

    const parentContainer = containerRef?.current;
    const parentBoundingRect = parentContainer?.getBoundingClientRect();
    const parentContainerWidth = parentBoundingRect?.width ? parentBoundingRect?.width - 12 : 0;
    const parentContainerHeight = parentBoundingRect?.height ? parentBoundingRect?.height - 12 : 0;

    const widthPercentage = width / columns * 100;
    const heightPercentage = height / rows * 100;

    const startX = (x / columns) * 100;
    const startY = (y / rows) * 100;

    const transX = (startX / 100) * (parentContainerWidth / scale) + (startX / 6 * scale);
    const transY = (startY / 100) * (parentContainerHeight / scale) + (startY / 6 * scale);


    return (
        <S.DropPreview style={{
            width: `calc(${widthPercentage}% + ${12 * scale}px)`,
            height: `calc(${heightPercentage}% + ${12 * scale}px)`,
            transform: `translate(${transX}px, ${transY}px)`
        }}/>
    )
}
