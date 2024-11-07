"use client";

import FixedAspectRatioContainer from "@components/FixedAspectRatioContainer";
import Grid from "@components/Grid";
import {useState} from "react";
import * as S from "./styles";
import {GridGroup} from "@components/Grid/context";

const ExampleComponent = () => (
    <S.Example>
        Example
    </S.Example>
)

export default function Home() {
    const columns = 8;
    const rows = 8;
    const [items, setItems] = useState<GridGroup[]>([({
        index: Math.random() * 1000,
        x: 0,
        y: 0,
        width: 2,
        height: 2,
        items: [{
            component: <ExampleComponent/>,
            index: Math.random() * 1000,
        }]
    })]);

    const findAvailablePosition = ({
                                       width,
                                       height
                                   }: {
        width: number,
        height: number
    }) => {
        const takenPositions = items.map(({x, y, width, height}) => ({
            x,
            y,
            x2: x + width,
            y2: y + height
        }));

        for (let x = 0; x < columns; x++) {
            for (let y = 0; y < rows; y++) {
                if (takenPositions.some(({x: takenX, y: takenY, x2, y2}) => {
                    return x < x2 && x + width > takenX && y < y2 && y + height > takenY;
                })) {
                    continue;
                }

                return {x, y};
            }
        }

        return null;
    }

    const newItem = (): GridGroup | null => {
        const availablePos = findAvailablePosition({width: 2, height: 2});

        if (!availablePos) return null;

        return ({
            index: Math.random() * 1000,
            x: availablePos.x,
            y: availablePos.y,
            width: 2,
            height: 2,
            items: [{
                component: <ExampleComponent/>,
                index: Math.random() * 1000,
            }]
        })
    };

    console.log(items)


    const onAddItem = () => {
        const item = newItem();
        if (!item) return;
        setItems(prev => [...prev, item]);
    }

    return (
        <S.Home>
            <S.Button onClick={onAddItem}>
                + Item
            </S.Button>
            <FixedAspectRatioContainer aspectRatio={16 / 9} width={1920}>
                <Grid columns={8} rows={8} groups={items} onChange={(newItems) => setItems(newItems)}/>
            </FixedAspectRatioContainer>
        </S.Home>
    )
}
