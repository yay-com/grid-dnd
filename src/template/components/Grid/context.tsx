import {createContext, memo, ReactNode, useContext, useState} from "react";
import {HandleKey} from "@components/Grid/Group/Resize";
import {createStore, StoreApi, useStore} from "zustand";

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
    onChange: (groups: GridGroup[]) => void,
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
    setCurrentlyOver: (currentlyOver: GridContextType['currentlyOver']) => void,
    setCurrentlyDragging: (currentlyDragging: GridContextType['currentlyDragging']) => void,
    columns: number,
    rows: number,
    setRows: (rows: number) => void,
    setColumns: (columns: number) => void
}

type GridProviderProps = {
    children: React.ReactNode,
    onChange: GridContextType['onChange'],
    initialGroups: GridContextType['groups'],
    columns: number,
    rows: number,
}

const GridContext = createContext<StoreApi<GridContextType> | null>(null);

const GridProvider = ({
                          children,
                          initialGroups,
                          onChange,
                          columns,
                          rows,
                      }: GridProviderProps) => {
    const [store] = useState(() => createStore<GridContextType>((set) => ({
        groups: initialGroups || [],
        columns,
        rows,
        currentlyOver: null,
        currentlyDragging: null,
        onChange: (groups) => {
            set({groups});
            onChange(groups);
        },
        setCurrentlyOver: (currentlyOver) => set({currentlyOver}),
        setCurrentlyDragging: (currentlyDragging) => set({currentlyDragging}),
        setColumns: (columns) => set({columns}),
        setRows: (rows) => set({rows}),
    })));

    return (
        <GridContext.Provider value={store}>
            {children}
        </GridContext.Provider>
    )
}

export default memo(GridProvider, (prevProps, nextProps) => {
    const columnsMatch = prevProps.columns === nextProps.columns;
    const rowsMatch = prevProps.rows === nextProps.rows;
    return columnsMatch && rowsMatch;
});

export const useGridContext = <T, >(selector: (state: GridContextType) => T): T => {
    const store = useContext(GridContext);
    if (!store) {
        throw new Error("useGridContext must be used within a GridProvider");
    }
    return useStore(store, selector);
}

export const useGroupsSelector = () => useGridContext((state) => state.groups);
export const useCurrentlyOverSelector = () => useGridContext((state) => state.currentlyOver);
export const useCurrentlyDraggingSelector = () => useGridContext((state) => state.currentlyDragging);
export const useColumnsSelector = () => useGridContext((state) => state.columns);
export const useRowsSelector = () => useGridContext((state) => state.rows);
export const useSetCurrentlyOver = () => useGridContext((state) => state.setCurrentlyOver);
export const useSetCurrentlyDragging = () => useGridContext((state) => state.setCurrentlyDragging);
export const useSetGroups = () => useGridContext((state) => state.onChange);
export const useSetColumns = () => useGridContext((state) => state.setColumns);
export const useSetRows = () => useGridContext((state) => state.setRows);
