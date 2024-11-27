import * as S from "./styles";
import useRevertScale from "@hooks/useRevertScale";
import {useAspectRatioScaleRef} from "@components/FixedAspectRatioContainer/context";

export type HandleKey = "n" | "e" | "s" | "w" | "ne" | "nw" | "se" | "sw";

const replaceInfinity = (value: number) => {
    if ([Infinity, -Infinity].includes(value)) {
        return 0;
    }
    return value;
}

const Handle = ({handle, active}: { handle: HandleKey, active: boolean }) => {
    const revertScale = useRevertScale();
    const scaleRef = useAspectRatioScaleRef();

    const scale = scaleRef.current;

    const distance = replaceInfinity(-10 / scale);

    const handleStyle = (handle: HandleKey) => {
        switch (handle) {
            case "n":
                return {
                    top: distance,
                    left: "50%",
                    transform: "translateX(-50%)",
                    cursor: "n-resize",
                };
            case "e":
                return {
                    top: "50%",
                    right: distance,
                    transform: "translateY(-50%)",
                    cursor: "e-resize",
                };
            case "s":
                return {
                    bottom: distance,
                    left: "50%",
                    transform: "translateX(-50%)",
                    cursor: "s-resize",
                };
            case "w":
                return {
                    top: "50%",
                    left: distance,
                    transform: "translateY(-50%)",
                    cursor: "w-resize",
                };
            case "ne":
                return {
                    top: distance,
                    right: distance,
                    cursor: "ne-resize"
                };
            case "nw":
                return {
                    top: distance,
                    left: distance,
                    cursor: "nw-resize"
                };
            case "se":
                return {
                    bottom: distance,
                    right: distance,
                    cursor: "se-resize"
                };
            case "sw":
                return {
                    bottom: distance,
                    left: distance,
                    cursor: "sw-resize",
                };
        }
    }

    return <S.Handle
        $active={active}
        data-resize-handle={handle}
        style={{
            ...handleStyle(handle),
            width: revertScale(18),
            height: revertScale(18)
        }}/>;
}

export default function Resize({active}: {
    active: HandleKey | null
}) {
    const handles: HandleKey[] = ["se", "sw", "ne", "nw", "e", "n", "s", "w"];
    return (
        <>
            {handles.map((handle, index) => (
                <Handle key={index} handle={handle} active={active === handle}/>
            ))}
        </>
    )
}
