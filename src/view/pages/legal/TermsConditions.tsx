import { LegalLayout } from "./LegalLayout";

export function TermsConditions() {
    return (
        <LegalLayout
            title="Terms &"
            titleAccent="Conditions"
            subtitle="The agreement between you and Ceylon Visit Tours Sri Lanka when you request, book, or use our services."
            lastUpdated="24 December 2026"
            showContact
            intro={
                <p>
                    Welcome to Ceylon Visit Tours Sri Lanka. By requesting, booking, or using our travel
                    and transportation services, customers agree to the following Terms and Conditions.
                </p>
            }
            sections={[
                {
                    number: 1,
                    title: "Our Services",
                    content: (
                        <>
                            <p>
                                Ceylon Visit Tours Sri Lanka provides customized travel planning and transportation
                                services in Sri Lanka. Our services may include:
                            </p>
                            <ul>
                                <li>Customized private tours and multi-day travel itineraries.</li>
                                <li>Airport pickup and drop-off services.</li>
                                <li>Private transportation and day trips.</li>
                                <li>Hotel and accommodation reservation arrangements.</li>
                                <li>Wildlife safaris and boat excursions.</li>
                                <li>Whale and dolphin watching arrangements.</li>
                                <li>Train ticket reservations.</li>
                                <li>Sightseeing tours and other travel-related activities.</li>
                            </ul>
                            <p>Services are arranged according to customer requirements and availability.</p>
                        </>
                    ),
                },
                {
                    number: 2,
                    title: "Customized Tour Planning",
                    content: (
                        <p>
                            Each tour itinerary is prepared according to the customer's travel dates, interests,
                            preferred destinations, group size, and other requirements. Customers may request
                            changes to the proposed itinerary before confirming their booking. The final itinerary
                            and quotation will be shared with the customer for approval. Any changes requested
                            after confirmation will be subject to availability and may result in additional charges.
                        </p>
                    ),
                },
                {
                    number: 3,
                    title: "Tour Quotations and Booking Confirmation",
                    content: (
                        <p>
                            All quotations are based on the itinerary, number of passengers, vehicle requirements,
                            travel dates, and services requested at the time of preparation. A booking will be
                            considered confirmed once the customer has accepted the proposed arrangements and
                            fulfilled any agreed confirmation or payment requirements. Quotations may be revised
                            if there are changes to the itinerary, passenger numbers, travel dates, or requested
                            services.
                        </p>
                    ),
                },
                {
                    number: 4,
                    title: "Transportation and Vehicle Arrangements",
                    content: (
                        <p>
                            We arrange suitable transportation according to the number of passengers, luggage
                            requirements, and nature of the tour. Vehicle photographs or vehicle types may be
                            shared with customers for approval before confirmation. In certain circumstances,
                            particularly during busy travel periods or when a particular vehicle is unavailable,
                            we may arrange an alternative vehicle of a similar category and standard. Any
                            significant change to the agreed vehicle category will be communicated to the
                            customer in advance for approval. Customers should inform us about special luggage
                            requirements, child seats, or other transportation needs when making their booking.
                        </p>
                    ),
                },
                {
                    number: 5,
                    title: "Payments and Pricing",
                    content: (
                        <p>
                            The total tour price and payment arrangements will be communicated to customers before
                            confirmation. Depending on the nature of the booking, an advance payment may be required,
                            particularly for hotel reservations, train tickets, or other services that require
                            advance payment. For other bookings, payment may be arranged in installments or
                            according to an agreed payment schedule. Customers must complete payments according to
                            the amounts and deadlines communicated and agreed upon during the booking process.
                            Payments may be accepted in applicable currencies and through the payment methods
                            communicated by us. Any applicable bank charges, currency conversion fees, or payment
                            processing fees will be communicated where relevant.
                        </p>
                    ),
                },
                {
                    number: 6,
                    title: "Hotel and Third-Party Reservations",
                    content: (
                        <p>
                            Hotel accommodation, train tickets, safaris, whale watching, and other activities may
                            be arranged through independent third-party service providers. Such reservations are
                            subject to the availability, booking conditions, payment requirements, and cancellation
                            policies of the respective providers. We will make reasonable efforts to arrange the
                            services requested by customers. However, we cannot guarantee availability until the
                            relevant reservation has been confirmed.
                        </p>
                    ),
                },
                {
                    number: 7,
                    title: "Flight Information and Airport Transfers",
                    content: (
                        <p>
                            Customers requesting airport pickup or drop-off services must provide accurate flight
                            details, including flight numbers, arrival or departure times, and relevant travel
                            information. This information is used to coordinate transportation arrangements and
                            prepare suitable travel schedules. Customers should inform us promptly of any flight
                            changes, delays, cancellations, or updated arrival and departure information.
                        </p>
                    ),
                },
                {
                    number: 8,
                    title: "Customer Responsibilities",
                    content: (
                        <>
                            <p>Customers are responsible for:</p>
                            <ul>
                                <li>Providing accurate booking and contact information.</li>
                                <li>Providing correct flight details and travel dates.</li>
                                <li>Reviewing and approving the proposed itinerary and quotation.</li>
                                <li>Making payments according to the agreed payment schedule.</li>
                                <li>Carrying valid passports, visas, and other required travel documents.</li>
                                <li>Following the rules and regulations of hotels, transportation providers, national parks, and other service providers.</li>
                                <li>Arriving at agreed pickup locations at the scheduled times.</li>
                            </ul>
                            <p>Customers are also responsible for checking their own visa and entry requirements for Sri Lanka.</p>
                        </>
                    ),
                },
                {
                    number: 9,
                    title: "Travel Documents and Reservations",
                    content: (
                        <p>
                            Passport details or copies may be requested when necessary for specific travel
                            reservations, including train tickets or other services requiring passenger
                            identification. Customers are responsible for providing accurate information when
                            such details are requested.
                        </p>
                    ),
                },
                {
                    number: 10,
                    title: "Itinerary Changes and Unforeseen Circumstances",
                    content: (
                        <p>
                            Travel itineraries may occasionally need to be adjusted due to weather conditions,
                            road closures, traffic, government restrictions, safety concerns, operational issues,
                            or other unforeseen circumstances. We will make reasonable efforts to inform customers
                            and suggest suitable alternative arrangements where necessary.
                        </p>
                    ),
                },
                {
                    number: 11,
                    title: "Third-Party Services and Activities",
                    content: (
                        <p>
                            Certain activities and services are operated by independent third-party providers.
                            These may include safari operators, whale-watching companies, hotels, train services,
                            and adventure activity operators. Such services are subject to their respective
                            operational rules, safety requirements, availability, and booking conditions.
                        </p>
                    ),
                },
                {
                    number: 12,
                    title: "Safety and Personal Belongings",
                    content: (
                        <p>
                            Customers are expected to follow reasonable safety instructions provided by drivers,
                            guides, and activity operators. Customers are responsible for their personal belongings,
                            travel documents, valuables, and electronic devices during their journey, subject to
                            applicable law.
                        </p>
                    ),
                },
                {
                    number: 13,
                    title: "Limitation of Responsibility",
                    content: (
                        <p>
                            We will make reasonable efforts to provide the agreed services with care and
                            professionalism. However, we are not responsible for delays, cancellations, service
                            interruptions, or losses caused by circumstances beyond our reasonable control,
                            including severe weather, natural disasters, government restrictions, road closures,
                            or independent third-party service failures. Nothing in these Terms and Conditions
                            excludes or limits any responsibility that cannot legally be excluded under
                            applicable law.
                        </p>
                    ),
                },
                {
                    number: 14,
                    title: "Privacy",
                    content: (
                        <p>
                            Customer information is collected and handled in accordance with our Privacy Policy.
                            By using our services, customers acknowledge that relevant personal information may be
                            used to arrange and coordinate their requested travel services.
                        </p>
                    ),
                },
                {
                    number: 15,
                    title: "Changes to These Terms",
                    content: (
                        <p>
                            Ceylon Visit Tours Sri Lanka reserves the right to update these Terms and Conditions
                            when necessary. The latest version will be published on our website.
                        </p>
                    ),
                },
                {
                    number: 16,
                    title: "Governing Law",
                    content: (
                        <p>
                            These Terms and Conditions shall be governed by the applicable laws of Sri Lanka.
                            Any disputes arising in connection with our services will be handled in accordance
                            with applicable Sri Lankan law.
                        </p>
                    ),
                },
                {
                    number: 17,
                    title: "Contact Information",
                    content: (
                        <p>
                            For questions, booking inquiries, or further information, please contact us using
                            the details below.
                        </p>
                    ),
                },
            ]}
        />
    );
}