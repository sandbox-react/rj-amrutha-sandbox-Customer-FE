import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { getData } from "../../Axios/axios";

export default function AboutAmruthaHero() {
    const [banner, setBanner] = useState(null);

    const fetchBanner = async () => {
        const response = await getData("/cms/banners/id/2");
        console.log(response);

        if (response?.success) {
            setBanner(response.data);
        }
    };

    useEffect(() => {
        fetchBanner();
    }, []);

    return (
        <Box
            sx={{
                width: "100vw",
                height: "70vh",

                position: "relative",
                left: "50%",
                right: "50%",
                marginLeft: "-50vw",
                marginRight: "-50vw",

                backgroundImage: `url(${banner?.imageUrl || "/Images/About.svg"})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        />
    );
}