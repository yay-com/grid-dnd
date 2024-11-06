import {useEffect, useRef, useState} from "react";
import * as S from "./styles";

type ContainerProps = {
    children: React.ReactNode;
    aspectRatio?: number;
    width?: number
}

export default function FixedAspectRatioContainer({children, aspectRatio = 16 / 9, width = 1920}: ContainerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const [scale, setScale] = useState(1);
    const [contentPosition, setContentPosition] = useState({x: 0, y: 0});

    const handleResize = () => {
        if (!containerRef.current) {
            return;
        }

        const container = containerRef.current;
        const containerWidth = container.clientWidth;

        setScale(containerWidth / width);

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
    }, []);

    console.log(scale);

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
                    <S.Content
                        ref={contentRef}
                        style={{
                            // transform: `scale(${scale})`,
                            // transformOrigin: 'center center',
                        }}
                    >
                        {children}
                    </S.Content>
                </S.ContentContainer>
            </S.VerticalContainer>
        </S.HorizontalContainer>
    );
}
