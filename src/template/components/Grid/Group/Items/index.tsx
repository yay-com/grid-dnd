import Item, {ItemProps} from "@components/Grid/Group/Item";
import {AnimatePresence} from "framer-motion";
import {GridGroup, GridGroupItem, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import {memo} from "react";

type ItemsProps = {
    index: GridGroup['index'],
    items: GridGroupItem[],
    isBeingDraggedOver: boolean
}

const Items = ({items, index, isBeingDraggedOver}: ItemsProps) => {
    const {groups, currentlyDragging, currentlyOver, setCurrentlyOver} = useGridContext();
    const draggedItems = groups.find(g => g.index === currentlyDragging?.group)?.items;

    const gridItems = (): ItemProps[] => {
        const itemIndex = currentlyOver?.itemIndex;
        const itemsCopy = [...items];

        if (isBeingDraggedOver && draggedItems?.length && itemIndex !== undefined) {
            itemsCopy.splice(itemIndex, 0, ...draggedItems.map(i => ({
                ...i,
                newItem: true
            } as ItemProps)));
        }

        return itemsCopy as ItemProps[];
    }

    const onMouseOver = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isBeingDraggedOver || !draggedItems) return;

        const totalItemsLength = items.length + draggedItems?.length;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const itemIndex = Math.floor(x / (rect.width / totalItemsLength));

        if (itemIndex !== currentlyOver?.itemIndex) {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            setCurrentlyOver({
                ...currentlyOver,
                itemIndex
            });
        }
    }

    return (
        <S.Items $isGrouped={items.length > 1} $draggedOver={isBeingDraggedOver} onMouseMove={onMouseOver}>
            <AnimatePresence>
                {gridItems().map((item, i) => (
                    <Item {...item} groupIndex={index} key={item.index}
                          items={gridItems().length} itemIndex={i}/>
                ))}
            </AnimatePresence>
        </S.Items>
    )
}

export default memo(Items, (prevProps, nextProps) => {
    const itemsMatch = prevProps.items.length === nextProps.items.length;
    const draggedOverMatch = prevProps.isBeingDraggedOver === nextProps.isBeingDraggedOver;
    return itemsMatch && draggedOverMatch;
})
