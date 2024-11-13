import {createContext, useContext} from "react";

type AspectRatioContextProps = {
    scale: number;
    contentPosition: { x: number, y: number };
    scaleRef: React.MutableRefObject<number>;
}

const AspectRatioContext = createContext<AspectRatioContextProps>({
    scale: 1,
    contentPosition: {x: 0, y: 0},
    scaleRef: {current: 1}
});

export const AspectRatioProvider = ({
                                        children,
                                        scale,
                                        contentPosition,
                                        scaleRef,
                                    }: {
    children: React.ReactNode;
    scale?: number;
    contentPosition?: { x: number, y: number };
    scaleRef: React.MutableRefObject<number>;
}) => (
    <AspectRatioContext.Provider value={{
        scale: scale || 1,
        contentPosition: contentPosition || {x: 0, y: 0},
        scaleRef
    }}>
        {children}
    </AspectRatioContext.Provider>
)

export const useAspectRatioContext = () => useContext(AspectRatioContext);
