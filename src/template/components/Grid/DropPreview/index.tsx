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
        width: group.width,
        height: group.height,
        x: currentlyOver.x,
        y: currentlyOver.y,
        groupIndex: group.index
    }) : false;

    if (!closestSpace) return;

    const {width, height, x, y} = closestSpace;

    const widthPercentage = width / columns * 100;
    const heightPercentage = height / rows * 100;

    const startX = (x / columns) * 100;
    const startY = (y / rows) * 100;

    const transX = ((startX / 100) * ((dimensions.width / scale) - 12) + 12);
    const transY = ((startY / 100) * ((dimensions.height / scale) - 12)) + 12;

    return (
        <AnimatePresence>
            <S.DropPreview
                as={motion.div}
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{
                    duration: .15,
                    ease: 'easeOut'
                }}
                style={{
                    width: ((dimensions.width / scale) - (columns + 1) * 12) * (widthPercentage / 100) + (12 * (width - 1)),
                    height: ((dimensions.height / scale) - (rows + 1) * 12) * (heightPercentage / 100) + (12 * (height - 1)),
                    transform: `translate(${transX}px, ${transY}px)`
                }}/>
        </AnimatePresence>
    )
}
