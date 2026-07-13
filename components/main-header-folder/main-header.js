

import Image from "next/image";
import logo from '../../public/images/logo.png';
import NavLink from "./nav-link";

const MainHeader = () => {
    return (
        <>
            <div>
                <div>
                    <Image src={logo} width={40} height={40} alt="header logo image" priority />
                </div>
                <div>
                    <NavLink href="/meals">Meals</NavLink>
                    <NavLink href="/community">Community</NavLink>
                </div>
            </div>
        </>
    )
}

export default MainHeader