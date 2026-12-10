import './style.css'
import { site } from '../data/site'
export const metadata = site.metadata
export default function Layout({children}){return <html lang="en"><body>{children}</body></html>}
