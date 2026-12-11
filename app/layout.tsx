import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Yachna Gupta — Creative Technologist',description:'Portfolio of Yachna Gupta: AI video production, full-stack development, creative design and education.',openGraph:{title:'Yachna Gupta — Creative Technologist',description:'Creative video and technology portfolio',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
