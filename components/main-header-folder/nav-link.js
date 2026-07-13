'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import myClasses from './nav-link.module.css';

const NavLink = ({ href, children }) => {
    let path = usePathname()
    return (
        <>
            <Link href={href} className={path.startsWith(href) ? myClasses.isActive : null}>{children}</Link>
        </>
    )
}

export default NavLink