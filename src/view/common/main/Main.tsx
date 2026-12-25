import { Navigate, Route, Routes } from "react-router-dom";
import { Contact } from "../../pages/contact/Contact.tsx";
import DestinationExplorer from "../../pages/destinations/DestinationExplorer.tsx";
import { Gallery } from "../../pages/gallery/Gallery.tsx";
import { Home } from "../../pages/home/Home.tsx";
import { Reviews } from "../../pages/reviews/Reviews.tsx";
import { TravelReels } from "../../pages/travelReels/TravelReels.tsx";
import { PrivacyPolicy } from "../../pages/legal/PrivacyPolicy.tsx";
import { RefundPolicy } from "../../pages/legal/RefundPolicy.tsx";
import { TermsConditions } from "../../pages/legal/TermsConditions.tsx";

export function Main() {

    return (
        <main className="bg-slate-900 ">
            <Routes>
                <Route index element={<Navigate to="/home" replace />} />
                <Route path="home" element={<Home />} />
                <Route path="reels" element={<TravelReels />} />
                {/*<Route path="/packages" element={<Packages />} />*/}
                <Route path="reviews" element={<Reviews />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="contact" element={<Contact />} />
                <Route path="destinations" element={<DestinationExplorer />} />
                {/*<Route path="book" element={<Book />} />*/}
                <Route path="privacy-policy" element={<PrivacyPolicy />} />
                <Route path="refund-policy" element={<RefundPolicy />} />
                <Route path="terms-conditions" element={<TermsConditions />} />
            </Routes>

        </main>
    );
}