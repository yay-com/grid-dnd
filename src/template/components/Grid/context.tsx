import {createContext, Dispatch, memo, ReactNode, SetStateAction, useContext} from "react";
import {HandleKey} from "@components/Grid/Group/Resize";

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
    onChange: React.Dispatch<React.SetStateAction<GridGroup[]>>,
    currentlyOver: {
        x: number,
        y: number,
        group?: GridGroup['index'],
        item?: GridGroup['index'],
        itemIndex?: number,
        width?: number,
        height?: number,
        resize?: HandleKey
    } | null,
    currentlyDragging: {
        group?: GridGroup['index'],
        item?: GridGroup['index'],
    } | null,
    setCurrentlyOver: Dispatch<SetStateAction<GridContextType['currentlyOver']>>,
    setCurrentlyDragging: Dispatch<SetStateAction<GridContextType['currentlyDragging']>>,
    columns: number,
    rows: number,
}

const GridContext = createContext<GridContextType>({
    groups: [],
    onChange: () => null,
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

const GridProvider = ({
                          children,
                          groups,
                          onChange,
                          currentlyOver,
                          currentlyDragging,
                          columns,
                          rows,
                          setCurrentlyOver,
                          setCurrentlyDragging,
                      }: {
    children: React.ReactNode,
    onChange: GridContextType['onChange'],
    groups: GridContextType['groups'],
    currentlyOver: GridContextType['currentlyOver'],
    setCurrentlyOver: GridContextType['setCurrentlyOver'],
    currentlyDragging: GridContextType['currentlyDragging'],
    setCurrentlyDragging: GridContextType['setCurrentlyDragging'],
    columns: number,
    rows: number,
}) => {
    return (
        <GridContext.Provider value={{
            groups,
            currentlyOver,
            currentlyDragging,
            setCurrentlyOver,
            setCurrentlyDragging,
            columns,
            rows,
            onChange,
        }}>
            {children}
        </GridContext.Provider>
    )
}

export default memo(GridProvider, (prevProps, nextProps) => {
    const groupsMatch = prevProps.groups.length === nextProps.groups.length && prevProps.groups.every((group, index) => {
        return group.index === nextProps.groups[index].index && group.items.length === nextProps.groups[index].items.length && group.items.every((item, itemIndex) => {
            return item.index === nextProps.groups[index].items[itemIndex].index;
        });
    }, prevProps.groups);
    const currentlyOverMatch = prevProps.currentlyOver?.x === nextProps.currentlyOver?.x && prevProps.currentlyOver?.y === nextProps.currentlyOver?.y && prevProps.currentlyOver?.group === nextProps.currentlyOver?.group && prevProps.currentlyOver?.item === nextProps.currentlyOver?.item && prevProps.currentlyOver?.itemIndex === nextProps.currentlyOver?.itemIndex && prevProps.currentlyOver?.width === nextProps.currentlyOver?.width && prevProps.currentlyOver?.height === nextProps.currentlyOver?.height;
    const currentlyDraggingMatch = prevProps.currentlyDragging?.group === nextProps.currentlyDragging?.group && prevProps.currentlyDragging?.item === nextProps.currentlyDragging?.item;
    const columnsMatch = prevProps.columns === nextProps.columns;
    const rowsMatch = prevProps.rows === nextProps.rows;
    return groupsMatch && currentlyOverMatch && currentlyDraggingMatch && columnsMatch && rowsMatch;
});
