'use client'

import {GridGroupItem} from "@components/Grid/context";
import * as S from "./styles";
import {memo} from "react";

const Item = ({component, index}: GridGroupItem) =>  {
    console.log('item')
    return (
        <S.Item>
            {component}
        </S.Item>
    )
}

export default memo(Item, ((prevProps, nextProps) => {
    return prevProps.component === nextProps.component && prevProps.index === nextProps.index
}))
