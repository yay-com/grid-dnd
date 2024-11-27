import {HandleKey} from "@components/Grid/Group/Resize";
import {GridGroup, useColumnsSelector, useGroupsSelector, useRowsSelector} from "@components/Grid/context";

export default function useClosestAvailableGridSpace() {
    const columns = useColumnsSelector();
    const rows = useRowsSelector();
    const groups = useGroupsSelector();

    const isSpaceAvailable = (
        posX: number,
        posY: number,
        width: number,
        height: number,
        ignoreGroupIndex?: GridGroup['index']
    ) => {
        if (posX + width > columns || posY + height > rows || posX < 0 || posY < 0) return false;

        for (const group of groups) {
            if (group.index === ignoreGroupIndex) continue;
            const overlapX = posX < group.x + group.width && posX + width > group.x;
            const overlapY = posY < group.y + group.height && posY + height > group.y;
            if (overlapX && overlapY) return false;
        }
        return true;
    };

    const findClosestPosition = (
        fixedX: number,
        fixedY: number,
        width: number,
        height: number,
        handle: HandleKey | undefined,
        ignoreGroupIndex?: GridGroup['index']
    ) => {
        let closestPosition = null;
        let minDistance = Infinity;

        for (let posY = 0; posY <= rows - height; posY++) {
            for (let posX = 0; posX <= columns - width; posX++) {
                // Adjust for the fixed corner
                const adjustedX = handle === "ne" || handle === "n" || handle === "nw" ? posX + width - 1 : posX;
                const adjustedY = handle === "nw" || handle === "w" || handle === "sw" ? posY + height - 1 : posY;

                if (isSpaceAvailable(posX, posY, width, height, ignoreGroupIndex)) {
                    const distance = Math.hypot(adjustedX - fixedX, adjustedY - fixedY);
                    if (distance < minDistance) {
                        minDistance = distance;
                        closestPosition = {x: posX, y: posY, width, height};
                    }
                }
            }
        }
        return closestPosition;
    };

    return ({
                width,
                height,
                x,
                y,
                groupIndex,
                resizeHandle
            }: {
        width: number;
        height: number;
        x: number;
        y: number;
        groupIndex?: GridGroup['index'];
        resizeHandle?: HandleKey;
    }): { x: number; y: number; width: number; height: number } | false => {
        let attemptWidth = width;
        let attemptHeight = height;

        // Fixed corner adjustments
        const fixedX = resizeHandle === "ne" || resizeHandle === "n" || resizeHandle === "nw" ? x + width - 1 : x;
        const fixedY = resizeHandle === "nw" || resizeHandle === "w" || resizeHandle === "sw" ? y + height - 1 : y;

        while (attemptWidth > 0 && attemptHeight > 0) {
            const closest = findClosestPosition(
                fixedX,
                fixedY,
                attemptWidth,
                attemptHeight,
                resizeHandle,
                groupIndex
            );
            if (closest) return closest;

            // Reduce dimensions if no space found
            if (attemptWidth > 1) attemptWidth--;
            else if (attemptHeight > 1) attemptHeight--;
            else break;
        }

        return false;
    };
}
