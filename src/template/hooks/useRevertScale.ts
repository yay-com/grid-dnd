import {useAspectRatioContext} from "@components/FixedAspectRatioContainer/context";

export default function useRevertScale() {
    const {scale} = useAspectRatioContext();

    return (value: number) => value / scale;
}
