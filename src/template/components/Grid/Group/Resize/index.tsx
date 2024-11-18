import * as S from "./styles";
import useRevertScale from "@hooks/useRevertScale";

export type HandleKey = "n" | "e" | "s" | "w" | "ne" | "nw" | "se" | "sw";

const Handle = ({handle}: { handle: HandleKey }) => {
    const revertScale = useRevertScale();

    const handleStyle = (handle: HandleKey) => {
        switch (handle) {
            case "n":
                return {
                    top: -8,
                    left: "50%",
                    transform: "translateX(-50%)",
                    cursor: "n-resize",
                };
            case "e":
                return {
                    top: "50%",
                    right: -8,
                    transform: "translateY(-50%)",
                    cursor: "e-resize",
                };
            case "s":
                return {
                    bottom: -8,
                    left: "50%",
                    transform: "translateX(-50%)",
                    cursor: "s-resize",
                };
            case "w":
                return {
                    top: "50%",
                    left: -8,
                    transform: "translateY(-50%)",
                    cursor: "w-resize",
                };
            case "ne":
                return {
                    top: -8,
                    right: -8,
                    cursor: "ne-resize"
                };
            case "nw":
                return {
                    top: -8,
                    left: -8,
                    cursor: "nw-resize"
                };
            case "se":
                return {
                    bottom: -8,
                    right: -8,
                    cursor: "se-resize"
                };
            case "sw":
                return {
                    bottom: -8,
                    left: -8,
                    cursor: "sw-resize",
                };
        }
    }

    return <S.Handle
        data-resize-handle={handle}
        style={{
            ...handleStyle(handle),
            width: revertScale(18),
            height: revertScale(18)
        }}/>;
}

export default function Resize() {
    const handles: HandleKey[] = ["se", "sw", "ne", "nw", "e", "n", "s", "w"];
    return (
        <>
            {handles.map((handle, index) => (
                <Handle key={index} handle={handle}/>
            ))}
        </>
    )
}
