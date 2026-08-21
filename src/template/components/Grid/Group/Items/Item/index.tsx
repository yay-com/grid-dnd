'use client'

import {GridGroup, GridGroupItem, useGridContext} from "@components/Grid/context";
import * as S from "./styles";
import {motion} from "framer-motion";
import {memo, useRef} from "react";
import {useAspectRatioScaleRef} from "@components/FixedAspectRatioContainer/context";
import useClosestAvailableGridSpace from "@hooks/useClosestAvailableGridSpace";
import useSpaceInfo from "@hooks/useSpaceInfo";

export type ItemProps = {
    groupIndex: GridGroup['index'],
    newItem?: boolean,
    items: number,
    itemIndex: number,
    groupDraggedOver?: boolean
} & GridGroupItem;

const Item = ({component, index, groupIndex, newItem, items, itemIndex, groupDraggedOver}: ItemProps) => {
    const {
        groups,
        currentlyDragging,
        currentlyOver,
        onChange,
        columns,
        rows,
        setCurrentlyDragging,
        setCurrentlyOver,
    } = useGridContext((state => state));
    const scaleRef = useAspectRatioScaleRef();
    const closestAvailableGridSpace = useClosestAvailableGridSpace();
    const spaceInfo = useSpaceInfo();

    const currentlyOverRef = useRef(currentlyOver);

    const itemRef = useRef<HTMLDivElement>(null);

    const left = (itemIndex / items) * 100;

    const isFirstItem = itemIndex === 0;
    const isLastItem = itemIndex === items - 1;

    const hidden = {
        maxWidth: 0,
        left: `${isFirstItem ? 0 : isLastItem ? 100 : left}%`,
        ...(!isFirstItem && !isLastItem ? {
            left: `${left + (100 / items / 2)}%`
        } : {})
    };
    const animate = {
        maxWidth: `${100 / items}%`,
        left: `${left}%`,
    };

    return (
        <S.Item
            ref={itemRef}
            as={motion.div}
            initial={newItem ? hidden : animate}
            animate={animate}
            exit={hidden}
            $newItem={newItem}
            $first={isFirstItem}
            $last={isLastItem}
            $groupDraggedOver={groupDraggedOver}
        >
            {component}
        </S.Item>
    )
}

export default memo(Item, ((prevProps, nextProps) => {
    return prevProps.component === nextProps.component && prevProps.index === nextProps.index && prevProps.newItem === nextProps.newItem && prevProps.items === nextProps.items && prevProps.itemIndex === nextProps.itemIndex && prevProps.groupDraggedOver === nextProps.groupDraggedOver;
}));
