import Item, {ItemProps} from "@components/Grid/Group/Item";
import {AnimatePresence} from "framer-motion";
import {GridGroup, GridGroupItem, useGridContext} from "@components/Grid/context";

type ItemsProps = {
    index: GridGroup['index'],
    items: GridGroupItem[],
}

export default function Items({items, index}: ItemsProps) {
    const {groups, currentlyDragging, currentlyOver} = useGridContext();
    const draggedItems = groups.find(g => g.index === currentlyDragging?.group)?.items;

    const isBeingDraggedOver = currentlyOver?.group === index;

    const gridItems = (): ItemProps[] => {
        return [
            ...items as ItemProps[],
            ...((isBeingDraggedOver && draggedItems?.length) ? [...draggedItems.map(i => ({
                ...i,
                newItem: true
            } as ItemProps)) || []] : []),
        ];
    }

    return (
        <div>
            <AnimatePresence>
                {gridItems().map((item) => (
                    <Item {...item} groupIndex={index} key={item.index}/>
                ))}
            </AnimatePresence>
        </div>
    )
}
