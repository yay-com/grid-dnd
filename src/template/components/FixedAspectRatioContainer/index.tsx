import {useEffect, useRef, useState} from "react";
import * as S from "./styles";
import {AspectRatioProvider} from "@components/FixedAspectRatioContainer/context";

type ContainerProps = {
    children: React.ReactNode;
    aspectRatio?: number;
    width?: number
}

export default function FixedAspectRatioContainer({children, aspectRatio = 16 / 9, width = 1920}: ContainerProps) {
    const [scale, setScale] = useState(1);
    const [contentPosition, setContentPosition] = useState({x: 0, y: 0});

    const containerRef = useRef<HTMLDivElement>(null);
    const scaleRef = useRef(scale);

    const handleResize = () => {
        if (!containerRef.current) {
            return;
        }

        const container = containerRef.current;
        const containerWidth = container.clientWidth;

        const newScale = containerWidth / width;
        setScale(newScale);
        scaleRef.current = newScale;

        const containerBoundingRect = container.getBoundingClientRect();
        const containerX = containerBoundingRect.x;
        const containerY = containerBoundingRect.y;

        setContentPosition({
            x: containerX,
            y: containerY,
        })

    };
    useEffect(() => {
        handleResize();

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [width, aspectRatio]);

    return (
        <S.HorizontalContainer style={{
            aspectRatio: `${aspectRatio}`,
        }}>
            <S.VerticalContainer
                style={{
                    aspectRatio: `${aspectRatio}`,
                }}
                ref={containerRef}
            >
                <S.ContentContainer
                    style={{
                        width,
                        height: width / aspectRatio,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                        top: `${contentPosition.y}px`,
                        left: `${contentPosition.x}px`,
                    }}
                >
                    <AspectRatioProvider scale={scale} contentPosition={contentPosition} scaleRef={scaleRef}>
                        {children}
                    </AspectRatioProvider>
                </S.ContentContainer>
            </S.VerticalContainer>
        </S.HorizontalContainer>
    );
}
