"use client";

import FixedAspectRatioContainer from "@components/FixedAspectRatioContainer";
import Grid from "@components/Grid";
import {useEffect, useRef, useState} from "react";
import * as S from "./styles";
import {GridGroup} from "@components/Grid/context";
import {v4} from "uuid";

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
    const [items, setItems] = useState<GridGroup[]>([]);
    const [columns, setColumns] = useState(8);
    const [rows, setRows] = useState(8);
    const [aspectWidth, setAspectWidth] = useState(16);
    const [aspectHeight, setAspectHeight] = useState(9);
    const [width, setWidth] = useState(1920);

    const findAvailablePosition = ({
                                       width,
                                       height,
                                       minWidth = 1,
                                       minHeight = 1
                                   }: {
        width: number,
        height: number,
        minWidth?: number,
        minHeight?: number
    }) => {
        const takenPositions = items.map(({ x, y, width, height }) => ({
            x,
            y,
            x2: x + width,
            y2: y + height
        }));

        // Function to check if a position is available (no overlap and within grid boundaries)
        const isPositionAvailable = (x: number, y: number, width: number, height: number): boolean => {
            // Ensure the item fits within the grid boundaries
            if (x + width > columns || y + height > rows || x < 0 || y < 0) {
                return false; // Out of bounds
            }

            // Check for overlap with existing items
            return !takenPositions.some(({ x: takenX, y: takenY, x2, y2 }) => {
                return !(x + width <= takenX || x >= x2 || y + height <= takenY || y >= y2);
            });
        };

        // Try placing the item at its current size, then shrink dimensions if necessary
        // First check with original width and height, then shrink and recheck all positions
        let currentWidth = width;
        let currentHeight = height;

        // Shrink width first, then height
        while (currentWidth >= minWidth && currentHeight >= minHeight) {
            // Loop over all positions and check if the item can fit in any of them
            for (let x = 0; x < columns; x++) {
                for (let y = 0; y < rows; y++) {
                    if (isPositionAvailable(x, y, currentWidth, currentHeight)) {
                        return { x, y, width: currentWidth, height: currentHeight };
                    }
                }
            }

            // If no position fits, shrink width (if possible)
            if (currentWidth > minWidth) {
                currentWidth--;
            }
            // If width can't shrink anymore, shrink height
            else if (currentHeight > minHeight) {
                currentHeight--;
            } else {
                break; // Exit if both dimensions are at the minimum size
            }
        }

        // If no position is found, return null
        return null;
    };

    const newItem = (): GridGroup | null => {
        const availablePos = findAvailablePosition({width: 2, height: 2});

        if (!availablePos) return null;

        return ({
            index: Math.random() * 1000,
            x: availablePos.x,
            y: availablePos.y,
            width: availablePos.width,
            height: availablePos.height,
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

    useEffect(() => {
        if (!items.length) {
            setItems([
                {
                    index: v4(),
                    x: 0,
                    y: 0,
                    width: 2,
                    height: 2,
                    items: [{
                        component: <ExampleComponent/>,
                        index: v4(),
                    }, {
                        component: <ExampleComponent/>,
                        index: v4(),
                    }]
                },
                {
                    index: v4(),
                    x: 0,
                    y: 2,
                    width: 3,
                    height: 2,
                    items: [{
                        component: <ExampleComponent/>,
                        index: v4(),
                    }]
                },
            ])
        }
    }, []);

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
