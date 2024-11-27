import {createContext, ReactNode, useContext} from "react";
import {createStore, useStore} from "zustand";

// Define the type for the state
type AspectRatioState = {
    scale: number;
    contentPosition: { x: number; y: number };
    scaleRef: React.MutableRefObject<number>;
    setScale: (scale: number) => void;
    setContentPosition: (position: { x: number; y: number }) => void;
};

const useAspectRatioStore = createStore<AspectRatioState>((set) => ({
    scale: 1,
    contentPosition: {x: 0, y: 0},
    scaleRef: {current: 1},
    setScale: (scale) => set({scale}),
    setContentPosition: (position) => set({contentPosition: position}),
}));

const AspectRatioContext = createContext<typeof useAspectRatioStore | null>(null);

export const AspectRatioProvider = ({children}: { children: ReactNode }) => {
    return (
        <AspectRatioContext.Provider value={useAspectRatioStore}>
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
