import {AnimatePresence} from "framer-motion";
import {GridContextType, GridGroup, GridGroupItem} from "@components/Grid/context";
import * as S from "./styles";
import Item from "@components/Grid/Group/Items/Item";
import {memo} from "react";

type ItemsProps = {
    index: GridGroup['index'],
    items: GridGroupItem[],
    isBeingDraggedOver: boolean,
    currentlyDragging?: GridContextType['currentlyDragging'],
    currentlyOver?: GridContextType['currentlyOver'],
    groups?: GridGroup[]
}

const Items = ({items, index, isBeingDraggedOver, currentlyDragging, currentlyOver, groups = []}: ItemsProps) => {
    const draggedItems = groups.find(g => g.index === currentlyDragging?.group)?.items || [];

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
        <S.Items $isGrouped={items.length > 1} $draggedOver={isBeingDraggedOver}
                 data-items={index}>
            <S.ItemsWrapper>
                <AnimatePresence>
                    {items.map((item, i) => (
                        <Item {...item} key={item.index} groupIndex={index}
                              items={isBeingDraggedOver ? (items.length + draggedItems.length) : items.length}
                              itemIndex={getItemKey(i)}
                              groupDraggedOver={isBeingDraggedOver}
                        />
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
    const currentlyDraggingMatch = prevProps.currentlyDragging === nextProps.currentlyDragging;
    const currentlyOverMatch = prevProps.currentlyOver === nextProps.currentlyOver;
    const groupsMatch = prevProps.groups === nextProps.groups;
    return draggedOverMatch && itemsMatch && currentlyDraggingMatch && currentlyOverMatch && groupsMatch;
})
