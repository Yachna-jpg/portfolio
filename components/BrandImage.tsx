'use client';
import {useState, type ImgHTMLAttributes} from 'react';
export default function BrandImage({fallback,src,...props}:ImgHTMLAttributes<HTMLImageElement>&{fallback?:string}){const [current,setCurrent]=useState(src);const [failed,setFailed]=useState(false);return failed?null:<img {...props} src={current} onError={()=>fallback&&current!==fallback?setCurrent(fallback):setFailed(true)}/>;}
