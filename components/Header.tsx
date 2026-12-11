import type { CSSProperties } from "react";
import BrandImage from "./BrandImage";
import { VideoGallery, ShowreelButton } from "./VideoGallery";

export default function Header() { return (
<header><a className={"logo"} href={"#"}>{"YG"}<span className={"accent"}>{"."}</span></a><nav><a href={"#work"}>{"Work"}</a><a href={"#services"}>{"Services"}</a><a href={"#skills"}>{"Skills"}</a><a href={"#about"}>{"About"}</a><a href={"#contact"}>{"Contact ↗"}</a></nav></header>
); }
