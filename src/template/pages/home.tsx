"use client";

import FixedAspectRatioContainer from "@components/FixedAspectRatioContainer";
import Grid from "@components/Grid";
import {useEffect, useRef, useState} from "react";
import * as S from "./styles";
import {GridGroup} from "@components/Grid/context";

const ExampleComponent = () => {
    const renderCount = useRef(0);

    useEffect(() => {
        renderCount.current++;
    })

    return (
        <S.Example>
            #{renderCount.current} Renders
        </S.Example>
    )
}

export default function Home() {
    const [items, setItems] = useState<GridGroup[]>([
        {
            index: Math.random() * 1000,
            x: 0,
            y: 0,
            width: 2,
            height: 2,
            items: [{
                component: <ExampleComponent/>,
                index: Math.random() * 1000,
            }, {
                component: <ExampleComponent/>,
                index: Math.random() * 1000,
            }]
        },
        {
            index: Math.random() * 1000,
            x: 0,
            y: 2,
            width: 2,
            height: 2,
            items: [{
                component: <ExampleComponent/>,
                index: Math.random() * 1000,
            }]
        },
        {
            index: Math.random() * 1000,
            x: 2,
            y: 2,
            width: 2,
            height: 2,
            items: [{
                component: <ExampleComponent/>,
                index: Math.random() * 1000,
            }]
        },
        // {
        //     index: Math.random() * 1000,
        //     x: 0,
        //     y: 6,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 2,
        //     y: 0,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 2,
        //     y: 2,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 2,
        //     y: 4,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 2,
        //     y: 6,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 4,
        //     y: 0,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 4,
        //     y: 2,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 4,
        //     y: 4,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 4,
        //     y: 6,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 6,
        //     y: 0,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 6,
        //     y: 2,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 6,
        //     y: 4,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
        // {
        //     index: Math.random() * 1000,
        //     x: 6,
        //     y: 6,
        //     width: 2,
        //     height: 2,
        //     items: [{
        //         component: <ExampleComponent/>,
        //         index: Math.random() * 1000,
        //     }]
        // },
    ]);
    const [columns, setColumns] = useState(8);
    const [rows, setRows] = useState(8);
    const [aspectWidth, setAspectWidth] = useState(16);
    const [aspectHeight, setAspectHeight] = useState(9);
    const [width, setWidth] = useState(1920);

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

    const onAddItem = () => {
        const item = newItem();
        if (!item) return;
        setItems(prev => [...prev, item]);
    }

    return (
        <S.Home>
            <S.Toolbar>
                <label>
                    <p>Columns</p>
                    <input
                        value={columns}
                        type="number"
                        onChange={(e) => setColumns(Number(e.target.value))}
                    />
                </label>
                <label>
                    <p>Rows</p>
                    <input
                        value={rows}
                        type="number"
                        onChange={(e) => setRows(Number(e.target.value))}
                    />
                </label>
                <label>
                    <p>AspectRatio</p>
                    Width
                    <input
                        value={aspectWidth}
                        type="number"
                        onChange={(e) => setAspectWidth(Number(e.target.value))}
                    />
                    Height
                    <input
                        value={aspectHeight}
                        type="number"
                        onChange={(e) => setAspectHeight(Number(e.target.value))}
                    />
                </label>
                <label>
                    <p>Width</p>
                    <input
                        value={width}
                        type="number"
                        onChange={(e) => setWidth(Number(e.target.value))}
                    />
                </label>
                <S.Button onClick={onAddItem}>
                    + Item
                </S.Button>
            </S.Toolbar>
            <FixedAspectRatioContainer aspectRatio={aspectWidth / aspectHeight} width={width}>
                <Grid columns={columns} rows={rows} groups={items} onChange={(newItems) => setItems(newItems)}/>
            </FixedAspectRatioContainer>
        </S.Home>
    )
}
