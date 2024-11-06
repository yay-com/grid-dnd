"use client";

import FixedAspectRatioContainer from "@components/FixedAspectRatioContainer";
import Grid from "@components/Grid";

export default function Home() {
    return (
        <FixedAspectRatioContainer aspectRatio={16 / 9} width={1920}>
            <Grid columns={8} rows={8}/>
        </FixedAspectRatioContainer>
    )
}
