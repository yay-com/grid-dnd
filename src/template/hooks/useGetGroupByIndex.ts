import {GridGroup, useGridContext} from "@components/Grid/context";

export default function useGetGroupByIndex() {
    const {groups} = useGridContext();

    return (index: GridGroup['index']) => {
        return groups?.find(group => group.index === index);
    }
}
