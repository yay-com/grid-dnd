import * as S from "./styles";
import {useGridContext} from "@components/Grid/context";
import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";
import {AnimatePresence, motion} from "framer-motion";

export default function DropPreview({
                                        dimensions
                                    }: {
    dimensions: {
        width: number,
        height: number
    }
}) {
    const {scale} = useAspectRatioContext();
    const {currentlyOver, currentlyDragging, groups, columns, rows} = useGridContext();

    const closestAvailableGridSpace = useClosestAvailableGridSpace();

    const group = groups.find(({index}) => index === currentlyDragging?.group);

    const visible = !(!currentlyOver || !currentlyDragging || !group || currentlyOver.group);

    const closestSpace = visible ? closestAvailableGridSpace({
        width: currentlyOver.width || group.width,
        height: currentlyOver.height || group.height,
        x: currentlyOver.x,
        y: currentlyOver.y,
        groupIndex: group.index
    }) : false;

    const {width, height, x, y} = closestSpace || {
        width: 0,
        height: 0,
        x: 0,
        y: 0
    };

    const widthPercentage = width / columns * 100;
    const heightPercentage = height / rows * 100;

    const startX = (x / columns) * 100;
    const startY = (y / rows) * 100;

    const transX = ((startX / 100) * ((dimensions.width / scale) - 12) + 12);
    const transY = ((startY / 100) * ((dimensions.height / scale) - 12)) + 12;

    const initial = {
        opacity: 0,
        transform: `translate(${transX}px, ${transY}px) scale(0)`,
    }
    const animate = {
        opacity: 1,
        scale: 1,
        transform: `translate(${transX}px, ${transY}px) scale(1)`,
    }
    const exit = {
        opacity: 0,
        scale: 0
    }

    return (
        <AnimatePresence>
            {closestSpace &&
                <S.DropPreview
                    as={motion.div}
                    initial={initial}
                    animate={animate}
                    exit={exit}
                    transition={{
                        duration: 0,
                        ease: 'easeOut'
                    }}
                    style={{
                        width: ((dimensions.width / scale) - (columns + 1) * 12) * (widthPercentage / 100) + (12 * (width - 1)),
                        height: ((dimensions.height / scale) - (rows + 1) * 12) * (heightPercentage / 100) + (12 * (height - 1)),
                    }}/>
            }
        </AnimatePresence>
    )
}
