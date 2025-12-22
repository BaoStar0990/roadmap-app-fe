import { useEffect, useState } from "react";
import moto from "../../../assets/images/mock-roadmap-image.jpg";
// import axios from "axios";

const RoadmapLinkImage = ({ url }: { url: string }) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        setImageUrl(url && url.length > 0 ? url : null)
    }, [url])

    // useEffect(() => {
    //     const fetchScreenshot = async () => {
    //         try {

    //             const response = await axios.get(
    //                 "https://shot.screenshotapi.net/screenshot",
    //                 {
    //                     params: {
    //                         token: "MQP7HMY-6DK45BQ-HKKJYKB-6G6ZEZJ", // Your API key
    //                         url: url,
    //                         file_type: "png",
    //                         wait_for_event: "load",
    //                         // Optional headers/cookies:
    //                         headers: JSON.stringify({
    //                             // Cookie: `token=${''}`, // if the target site requires a token
    //                         }),
    //                     },
    //                     responseType: "blob", // important for images
    //                 }
    //             );
                
    //             console.log(response)

    //             // Convert blob to URL
    //             const blobUrl = URL.createObjectURL(response.data);
    //             setImageUrl(blobUrl);
    //         } catch (error) {
    //             console.error("Failed to fetch screenshot", error);
    //         }
    //     };

    //     fetchScreenshot();
    // }, [url]);

    return (
        <div className="mt-6 rounded-2xl overflow-hidden">
            {imageUrl && imageUrl.length > 0
            ? <img 
                src={imageUrl} 
                alt="Roadmap image" 
                className="w-full h-auto object-cover" 
                onError={(e) => {
                    e.currentTarget.src = moto;
                }}
            />
            : <></>
            }
        </div>
    );
};

export default RoadmapLinkImage;
