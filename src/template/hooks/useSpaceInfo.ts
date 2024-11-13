import {GridGroup, useGridContext} from "@components/Grid/context";

export default function useSpaceInfo() {
    const {columns, rows, groups} = useGridContext();

    const spaceIsTakenBy = (posX: number, posY: number, width: number, height: number, ignoreGroupIndex?: GridGroup['index']) => {
        if (posX + width > columns || posY + height > rows) return false;

        for (const group of groups) {
            if (group.index === ignoreGroupIndex) continue;
            const overlapX = posX < group.x + group.width && posX + width > group.x;
            const overlapY = posY < group.y + group.height && posY + height > group.y;
            if (overlapX && overlapY) return group;
        }

        return false;
    }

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
    }) => {
        let attemptWidth = width;
        let attemptHeight = height;

        while (attemptWidth > 0 && attemptHeight > 0) {
            const closest = spaceIsTakenBy(x, y, attemptWidth, attemptHeight, groupIndex);

            if (closest) return closest;

            if (attemptWidth > attemptHeight) {
                attemptWidth--;
            } else {
                attemptHeight--;
            }
        }

        return false;
    }
}
