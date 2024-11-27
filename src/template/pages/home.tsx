"use client";

import FixedAspectRatioContainer from "@components/FixedAspectRatioContainer";
import Grid from "@components/Grid";
import {useState} from "react";
import * as S from "./styles";
import GridProvider, {GridGroup} from "@components/Grid/context";
import Toolbar, {ExampleComponent} from "@components/Toolbar";
import {AspectRatioProvider} from "@components/FixedAspectRatioContainer/context";

export default function Home() {
    const [groups, setGroups] = useState<GridGroup[]>([
        {
            index: 'a',
            x: 0,
            y: 0,
            width: 2,
            height: 2,
            items: [{
                component: <ExampleComponent/>,
                index: 'a',
            }, {
                component: <ExampleComponent/>,
                index: 'aa',
            }]
        },
        {
            index: 'b',
            x: 0,
            y: 2,
            width: 3,
            height: 2,
            items: [{
                component: <ExampleComponent/>,
                index: 'bb',
            }]
        }
    ]);

    return (
        <S.Home>
            <GridProvider
                initialGroups={groups}
                columns={8}
                rows={8}
                onChange={(items) => setGroups((items))}
            >
                <AspectRatioProvider
                    width={1920}
                    aspectWidth={16}
                    aspectHeight={9}
                >
                    <Toolbar/>
                    <FixedAspectRatioContainer>
                        <Grid/>
                    </FixedAspectRatioContainer>
                </AspectRatioProvider>
            </GridProvider>
        </S.Home>
    )
}
