import { FloatingBanner } from "../floatingBanner/FloatingBanner.tsx";
import { Footer } from "../footer/Footer.tsx";
import { Main } from "../main/Main.tsx";
import { Navbar } from "../navbar/Navbar.tsx";
import SideContactBar from "../sideContactBar/SideContactBar.tsx";

export function DefaultLayout() {
    return (
        <>
            <Navbar />
            <Main/>
            <Footer />
            <FloatingBanner />
            <SideContactBar/>
        </>
    );

}