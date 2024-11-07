import {createContext, Dispatch, ReactNode, SetStateAction, useContext} from "react";

export type GridGroupItem = {
    index: GridGroup['index'],
    component: ReactNode,
    disabled?: boolean
}

export type GridGroup = {
    index: string | number,
    x: number,
    y: number,
    width: number,
    height: number,
    disabled?: boolean,
    items: GridGroupItem[]
}

export type GridContextType = {
    groups: GridGroup[],
    currentlyOver: {
        x: number,
        y: number,
        group?: GridGroup['index'],
        item?: GridGroup['index']
    } | null,
    currentlyDragging: {
        group?: GridGroup['index'],
        item?: GridGroup['index']
    } | null,
    setCurrentlyOver: Dispatch<SetStateAction<GridContextType['currentlyOver']>>,
    setCurrentlyDragging: Dispatch<SetStateAction<GridContextType['currentlyDragging']>>,
    columns: number,
    rows: number
}

const GridContext = createContext<GridContextType>({
    groups: [],
    currentlyOver: null,
    currentlyDragging: null,
    setCurrentlyOver: () => {
    },
    setCurrentlyDragging: () => {
    },
    columns: 0,
    rows: 0
});

export const useGridContext = () => {
    const context = useContext(GridContext);
    if (!context) {
        throw new Error("useGridContext must be used within a GridProvider");
    }
    return context;
}

export const useGridSpaceAvailable = () => {
    const {groups, columns, rows} = useGridContext();

    return ({x, y, width, height, groupIndex}: {
        x: number, y: number, width: number, height: number, groupIndex: GridGroup['index']
    }) => {
        // check if in bounds of grid
        if (x < 0 || y < 0 || x + width > columns || y + height > rows) {
            return false;
        }

        // check if any of the spaces are taken by a different group
        for (let i = x; i < x + width; i++) {
            for (let j = y; j < y + height; j++) {
                if (groups.some(group => group.index !== groupIndex && group.x <= i && group.x + group.width > i && group.y <= j && group.y + group.height > j)) {
                    return false;
                }
            }
        }

        return true;
    }
}

export const GridProvider = ({
                                 children,
                                 groups,
                                 currentlyOver,
                                 currentlyDragging,
                                 columns,
                                 rows,
                                 setCurrentlyOver,
                                 setCurrentlyDragging
                             }: {
    children: React.ReactNode,
    groups: GridGroup[],
    currentlyOver: GridContextType['currentlyOver'],
    setCurrentlyOver: GridContextType['setCurrentlyOver'],
    currentlyDragging: GridContextType['currentlyDragging'],
    setCurrentlyDragging: GridContextType['setCurrentlyDragging'],
    columns: number,
    rows: number
}) => {
    return (
        <GridContext.Provider value={{
            groups,
            currentlyOver,
            currentlyDragging,
            setCurrentlyOver,
            setCurrentlyDragging,
            columns,
            rows
        }}>
            {children}
        </GridContext.Provider>
    )
}
