import {createContext, useContext} from "react";

type AspectRatioContextProps = {
    scale: number;
    contentPosition: { x: number, y: number };
}

const AspectRatioContext = createContext<AspectRatioContextProps>({
    scale: 1,
    contentPosition: {x: 0, y: 0}
});

export const AspectRatioProvider = ({
                                        children,
                                        scale,
                                        contentPosition,
                                    }: {
    children: React.ReactNode;
    scale?: number;
    contentPosition?: { x: number, y: number };
}) => (
    <AspectRatioContext.Provider value={{
        scale: scale || 1,
        contentPosition: contentPosition || {x: 0, y: 0}
    }}>
        {children}
    </AspectRatioContext.Provider>
)

export const useAspectRatioContext = () => useContext(AspectRatioContext);
