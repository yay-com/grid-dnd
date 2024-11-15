import {AnimatePresence} from "framer-motion";
import {GridGroup, GridGroupItem, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import Item from "@components/Grid/Group/Items/Item";
import {memo} from "react";

type ItemsProps = {
    index: GridGroup['index'],
    items: GridGroupItem[],
    isBeingDraggedOver: boolean
}

const Items = ({items, index, isBeingDraggedOver}: ItemsProps) => {
    const {groups, currentlyDragging, currentlyOver, setCurrentlyOver} = useGridContext();
    const draggedItems = groups.find(g => g.index === currentlyDragging?.group)?.items || [];

    const onMouseOver = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isBeingDraggedOver || !draggedItems) return;

        const totalItemsLength = items.length + draggedItems?.length;

        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const itemIndex = Math.min(Math.floor(x / (rect.width / totalItemsLength)), items.length)

        if (itemIndex !== currentlyOver?.itemIndex) {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            setCurrentlyOver({
                ...currentlyOver,
                itemIndex: 1
            });
        }
    }

    const getItemKey = (ind: number) => {
        if (!draggedItems.length || !isBeingDraggedOver || (currentlyOver?.itemIndex === undefined)) return ind;
        if (ind < currentlyOver?.itemIndex) {
            return ind;
        }
        return ind + draggedItems.length;
    }

    const getCurrentlyOverItemKey = (ind: number) => {
        if (!draggedItems.length || !isBeingDraggedOver || (currentlyOver?.itemIndex === undefined)) return ind;
        return ind + currentlyOver?.itemIndex;
    }

    return (
        <S.Items $isGrouped={items.length > 1} $draggedOver={isBeingDraggedOver} onMouseMove={onMouseOver}
                 data-items={index}>
            <S.ItemsWrapper>
                <AnimatePresence>
                    {items.map((item, i) => (
                        <Item {...item} key={item.index} groupIndex={index}
                              items={isBeingDraggedOver ? (items.length + draggedItems.length) : items.length}
                              itemIndex={getItemKey(i)}/>
                    ))}
                    {isBeingDraggedOver && draggedItems.map((item, i) => (
                        <Item {...item} key={item.index} groupIndex={index}
                              items={items.length + draggedItems.length} itemIndex={getCurrentlyOverItemKey(i)}
                              newItem/>
                    ))}
                </AnimatePresence>
            </S.ItemsWrapper>
        </S.Items>
    )
}

export default memo(Items, (prevProps, nextProps) => {
    const itemsMatch = prevProps.items.length === nextProps.items.length;
    const draggedOverMatch = prevProps.isBeingDraggedOver === nextProps.isBeingDraggedOver;
    return itemsMatch && draggedOverMatch;
})
