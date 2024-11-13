'use client'

import {GridGroup, GridGroupItem} from "@components/Grid/context";
import * as S from "./styles";
import {memo} from "react";

type ItemProps = {
    groupIndex: GridGroup['index'],
} & GridGroupItem;

const Item = ({component, index, groupIndex}: ItemProps) => {
    return (
        <S.Item>
            {component}
        </S.Item>
    )
}

export default memo(Item, ((prevProps, nextProps) => {
    return prevProps.component === nextProps.component && prevProps.index === nextProps.index
}))
