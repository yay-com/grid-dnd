import {createContext, ReactNode, useContext, useState} from "react";
import {createStore, StoreApi, useStore} from "zustand";

// Define the type for the state
type AspectRatioState = {
    scale: number;
    contentPosition: { x: number; y: number };
    scaleRef: React.MutableRefObject<number>;
    setScale: (scale: number) => void;
    setContentPosition: (position: { x: number; y: number }) => void;
    aspectWidth: number;
    aspectHeight: number;
    setAspectWidth: (width: number) => void;
    setAspectHeight: (height: number) => void;
    width: number;
    setWidth: (width: number) => void;
};

type AspectRatioProviderProps = {
    children: ReactNode;
    width: number;
    aspectWidth: number;
    aspectHeight: number;
}

const AspectRatioContext = createContext<StoreApi<AspectRatioState> | null>(null);

export const AspectRatioProvider = ({children, width, aspectWidth, aspectHeight}: AspectRatioProviderProps) => {
    const [store] = useState(() => createStore<AspectRatioState>((set) => ({
        scale: 1,
        contentPosition: {x: 0, y: 0},
        scaleRef: {current: 1},
        setScale: (scale) => set({scale}),
        setContentPosition: (position) => set({contentPosition: position}),
        aspectWidth,
        aspectHeight,
        setAspectWidth: (width) => set({aspectWidth: width}),
        setAspectHeight: (height) => set({aspectHeight: height}),
        width,
        setWidth: (width) => set({width}),
    })))
    return (
        <AspectRatioContext.Provider value={store}>
            {children}
        </AspectRatioContext.Provider>
    );
};

export const useAspectRatioSelector = <T, >(selector: (state: AspectRatioState) => T): T => {
    const store = useContext(AspectRatioContext);
    if (!store) {
        throw new Error("useAspectRatioSelector must be used within an AspectRatioProvider");
    }
    return useStore(store, selector);
};

export const useAspectRatio = () => useAspectRatioSelector((state) => state);
export const useAspectRatioScale = () => useAspectRatioSelector((state) => state.scale);
export const useAspectRatioContentPosition = () => useAspectRatioSelector((state) => state.contentPosition);
export const useAspectRatioScaleRef = () => useAspectRatioSelector((state) => state.scaleRef);
export const useSetAspectRatioScale = () => useAspectRatioSelector((state) => state.setScale);
export const useSetAspectRatioContentPosition = () => useAspectRatioSelector((state) => state.setContentPosition);
export const useAspectRatioWidth = () => useAspectRatioSelector((state) => state.aspectWidth);
export const useAspectRatioHeight = () => useAspectRatioSelector((state) => state.aspectHeight);
export const useSetAspectRatioWidth = () => useAspectRatioSelector((state) => state.setAspectWidth);
export const useSetAspectRatioHeight = () => useAspectRatioSelector((state) => state.setAspectHeight);
export const useAspectRatioWidthValue = () => useAspectRatioSelector((state) => state.width);
export const useSetAspectRatioWidthValue = () => useAspectRatioSelector((state) => state.setWidth);
