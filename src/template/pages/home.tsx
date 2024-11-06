"use client";

import FixedAspectRatioContainer from "@components/FixedAspectRatioContainer";

export default function Home() {
    return (
        <FixedAspectRatioContainer aspectRatio={16 / 9} width={1920}>
            <div>test</div>
        </FixedAspectRatioContainer>
    )
}
