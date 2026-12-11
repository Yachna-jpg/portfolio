import type { CSSProperties } from "react";
import BrandImage from "./BrandImage";
import { VideoGallery, ShowreelButton } from "./VideoGallery";

export default function Hero() { return (
<div className={"hero"}><div className={"eyebrow"}>{"Developer / AI creator / Educator / Digital marketing"}</div><h1>{"Every frame."}<br /><span className={"accent"}>{"A new story."}</span></h1><p>{"I'm Yachna Gupta — a full-stack developer, AI content creator and educator. I bring together technology, visual storytelling, creative editing and digital marketing to build engaging digital experiences."}</p><div className={"actions"}><a className={"btn primary"} href={"#work"}>{"Explore my work ↘"}</a><ShowreelButton /></div></div>
); }
