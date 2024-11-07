import {GridGroupItem} from "@components/Grid/context";
import * as S from "./styles";

export default function Item({component, index}: GridGroupItem) {
    return (
        <S.Item>
            Item {index}
        </S.Item>
    )
}
