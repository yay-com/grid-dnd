'use client'

import {GridGroup, GridGroupItem} from "@components/Grid/context";
import * as S from "./styles";
import {motion} from "framer-motion";
import {memo} from "react";

export type ItemProps = {
    groupIndex: GridGroup['index'],
    newItem?: boolean,
    items: number,
    itemIndex: number
} & GridGroupItem;

const Item = ({component, index, groupIndex, newItem, items, itemIndex}: ItemProps) => {
    const left = (itemIndex / items) * 100;
    const initial = {
        maxWidth: 0,
        left: `${left}%`,
    };
    const animate = {
        maxWidth: `${100 / items}%`,
        left: `${left}%`
    };
    const exit = {
        maxWidth: 0,
    };

    if (newItem) {
        console.log(left)
    }

    return (
        <S.Item
            as={motion.div}
            initial={newItem ? initial : animate}
            animate={animate}
            exit={exit}
            transition={{
                duration: 1,
                ease: 'easeOut'
            }}
            $newItem={newItem}
        >
            {component}
        </S.Item>
    )
}

// export default memo(Item, ((prevProps, nextProps) => {
//     return prevProps.component === nextProps.component && prevProps.index === nextProps.index
// }))

export default memo(Item, ((prevProps, nextProps) => {
    return prevProps.component === nextProps.component && prevProps.index === nextProps.index && prevProps.newItem === nextProps.newItem && prevProps.items === nextProps.items && prevProps.itemIndex === nextProps.itemIndex
}));
