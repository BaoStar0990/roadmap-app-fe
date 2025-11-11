import React, { useEffect, useState } from "react";
import axios from "axios";
import moto from "../../../assets/images/moto.jpg";

const RoadmapLinkImage = ({ url }: { url: string }) => {
    const [imageUrl, setImageUrl] = useState("mockurl");

    useEffect(() => {
    //     setImageUrl(`https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&force=true`);
    }, [url]);

    // useEffect(() => {
    //     const fetchScreenshot = async () => {
    //         try {
    //             const response = await axios.get(
    //                 `https://shot.screenshotapi.net/v3/screenshot`,
    //                 {
    //                     params: {
    //                         token: "N5PFJ1Z-4ZHM6ZT-P78VKW2-T38900H",
    //                         url: url,
    //                         file_type: "png",
    //                         proxy: "http://xo:llksoigsgrewvc@157.230.191.197:3128"
    //                     },
    //                 }
    //             );

    //             setImageUrl(response.data.screenshot);
                
    //         } catch (error) {
    //             console.error("Failed to fetch screenshot", error);
    //         }
    //     };

    //     fetchScreenshot();
    // }, [url]);

    return (
        <div className="mt-6 rounded-2xl overflow-hidden">
            {imageUrl ? (
                <img src={moto} alt="Roadmap image" className="w-full h-auto object-cover" />
            ) : (
                <p>Loading preview...</p>
            )}
        </div>
    );
};

export default RoadmapLinkImage;
