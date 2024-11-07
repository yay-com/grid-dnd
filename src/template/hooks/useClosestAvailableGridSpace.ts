import {GridGroup, useGridContext} from "@components/Grid/context";

// groups: {x, y, width, height, index: number}[]
// columns: number,
// rows: number,
// currentlyDragging: {group: number} | null
// currentlyOver: {x: number, y: number} | null

export default function useClosestAvailableGridSpace() {
    const {columns, rows, groups} = useGridContext();

    const isSpaceAvailable = (posX: number, posY: number, width: number, height: number, ignoreGroupIndex?: GridGroup['index']) => {
        // Check if the position is within bounds
        if (posX + width > columns || posY + height > rows) return false;

        // Check if there's overlap with any group except the ignored group
        for (const group of groups) {
            if (group.index === ignoreGroupIndex) continue;
            const overlapX = posX < group.x + group.width && posX + width > group.x;
            const overlapY = posY < group.y + group.height && posY + height > group.y;
            if (overlapX && overlapY) return false;
        }
        return true;
    };

    const findClosestPosition = (x: number, y: number, width: number, height: number, ignoreGroupIndex?: GridGroup['index']) => {
        let closestPosition = null;
        let minDistance = Infinity;

        for (let posY = 0; posY <= rows - height; posY++) {
            for (let posX = 0; posX <= columns - width; posX++) {
                if (isSpaceAvailable(posX, posY, width, height, ignoreGroupIndex)) {
                    const distance = Math.hypot(posX - x, posY - y);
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
                groupIndex
            }: {
        width: number,
        height: number,
        x: number,
        y: number,
        groupIndex?: GridGroup['index']
    }): {
        x: number,
        y: number,
        width: number,
        height: number
    } | false => {
        let attemptWidth = width;
        let attemptHeight = height;

        while (attemptWidth > 0 && attemptHeight > 0) {
            const closest = findClosestPosition(x, y, attemptWidth, attemptHeight, groupIndex);
            if (closest) return closest;

            // If no space is found, reduce the dimensions
            if (attemptWidth > 1) attemptWidth--;
            else if (attemptHeight > 1) attemptHeight--;
            else break;
        }

        return false;
    }
}
