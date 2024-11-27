import {useAspectRatioScale} from "@components/FixedAspectRatioContainer/context";

export default function useRevertScale() {
    const scale = useAspectRatioScale();

    return (value: number) => value / scale;
}
