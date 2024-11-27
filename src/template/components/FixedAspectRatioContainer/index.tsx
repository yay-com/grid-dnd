import {AspectRatioProvider, useAspectRatioSelector} from "@components/FixedAspectRatioContainer/context";
import * as S from "./styles";
import {useEffect, useRef} from "react";

type ContainerProps = {
    children: React.ReactNode;
    aspectRatio?: number;
    width?: number
}

const Container = ({children, aspectRatio = 16 / 9, width = 1920}: ContainerProps) => {
    const {scale, setScale, contentPosition, setContentPosition, scaleRef} = useAspectRatioSelector((state) => state);

    const containerRef = useRef<HTMLDivElement>(null);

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
                    {children}
                </S.ContentContainer>
            </S.VerticalContainer>
        </S.HorizontalContainer>
    );
}

export default function AspectRatioContainer(props: ContainerProps) {
    return (
        <AspectRatioProvider>
            <Container {...props}>
                {props.children}
            </Container>
        </AspectRatioProvider>
    )
}
