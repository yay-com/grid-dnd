import {createContext, useContext, useMemo} from "react";

type AspectRatioContextProps = {
    scale: number;
    contentPosition: { x: number; y: number };
    scaleRef: React.MutableRefObject<number>;
};

const AspectRatioContext = createContext<AspectRatioContextProps | null>(null);

export const AspectRatioProvider = ({
                                        children,
                                        scale = 1,
                                        contentPosition = {x: 0, y: 0},
                                        scaleRef,
                                    }: {
    children: React.ReactNode;
    scale?: number;
    contentPosition?: { x: number; y: number };
    scaleRef: React.MutableRefObject<number>;
}) => {
    const value = useMemo(() => ({scale, contentPosition, scaleRef}), [scale, contentPosition, scaleRef]);

    return <AspectRatioContext.Provider value={value}>{children}</AspectRatioContext.Provider>;
};

export const useAspectRatioContext = () => {
    const context = useContext(AspectRatioContext);
    if (!context) {
        throw new Error("useAspectRatioContext must be used within an AspectRatioProvider");
    }
    return context;
};

export const useSelector = <T, >(
    selector: (context: AspectRatioContextProps) => T
): T => {
    const context = useAspectRatioContext();
    const selectedValue = selector(context);

    return useMemo(() => selectedValue, [selectedValue]);
};
