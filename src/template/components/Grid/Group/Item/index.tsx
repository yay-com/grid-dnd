'use client'

import {GridGroup, GridGroupItem} from "@components/Grid/context";
import * as S from "./styles";
import {memo} from "react";
import {motion} from "framer-motion";

export type ItemProps = {
    groupIndex: GridGroup['index'],
    newItem?: boolean
} & GridGroupItem;

const Item = ({component, index, groupIndex, newItem}: ItemProps) => {
    const initial = {
        opacity: 0,
        scale: 0,
        maxWidth: 0
    };
    const animate = {
        opacity: 1,
        scale: 1,
        maxWidth: '100%'
    };
    const exit = {
        opacity: 0,
        maxWidth: 0
    };
    return (
        <S.Item
            as={motion.div}
            initial={newItem ? initial : animate}
            animate={animate}
            exit={exit}
            $newItem={newItem}
        >
            {component}
        </S.Item>
    )
}

export default memo(Item, ((prevProps, nextProps) => {
    return prevProps.component === nextProps.component && prevProps.index === nextProps.index
}))
