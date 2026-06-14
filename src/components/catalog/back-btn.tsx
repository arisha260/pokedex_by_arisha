import { Link } from "react-router";



export function BackBtn () {
    return (
        <Link to={"/catalog"} className="text-[1rem] font-[VCR_OSD_Mono_Nova] text-black underline">{"< Back to the list"}</Link> 
    )
}