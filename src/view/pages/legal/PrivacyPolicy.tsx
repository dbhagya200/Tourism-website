import { LegalLayout } from "./LegalLayout";

export function PrivacyPolicy() {
    return (
        <LegalLayout
            title="Privacy"
            titleAccent="Policy"
            subtitle="How we collect, use, store, and share your personal information when you use our travel services."
            lastUpdated="24 December 2026"
            showContact
            intro={
                <p>
                    At Ceylon Visit Tours Sri Lanka, we respect the privacy of our customers and are committed
                    to protecting their personal information. This Privacy Policy explains how we collect,
                    use, store, and share personal information when customers contact us, request tour
                    arrangements, or use our travel services.
                </p>
            }
            sections={[
                {
                    number: 1,
                    title: "Information We Collect",
                    content: (
                        <>
                            <p>Depending on the services requested, we may collect the following information:</p>
                            <ul>
                                <li>Full name and contact details, including email address and telephone or WhatsApp number.</li>
                                <li>Travel dates, arrival and departure dates, and flight details, including flight numbers and arrival and departure times.</li>
                                <li>Hotel accommodation details and travel preferences.</li>
                                <li>Number of passengers and other information necessary to prepare customized tour itineraries.</li>
                                <li>Passport details or passport copies, only when required for specific reservations, such as train tickets or other travel-related bookings that require passport information.</li>
                                <li>Payment and transaction details necessary to process and confirm bookings.</li>
                            </ul>
                            <p>We only request information that is reasonably necessary to arrange and provide our services.</p>
                        </>
                    ),
                },
                {
                    number: 2,
                    title: "How We Use Your Information",
                    content: (
                        <>
                            <p>We use the information collected for the following purposes:</p>
                            <ul>
                                <li>To communicate with customers and respond to travel inquiries.</li>
                                <li>To prepare customized tour itineraries according to customers' travel dates, interests, and preferences.</li>
                                <li>To provide tour quotations and confirm travel arrangements.</li>
                                <li>To arrange transportation, airport pickups, drop-offs, and other travel services.</li>
                                <li>To make hotel, train ticket, safari, and other activity reservations when requested.</li>
                                <li>To coordinate with customers, drivers, hotels, and relevant service providers.</li>
                                <li>To process payments, maintain booking records, and provide customer support.</li>
                            </ul>
                        </>
                    ),
                },
                {
                    number: 3,
                    title: "Sharing of Personal Information",
                    content: (
                        <>
                            <p>We may share relevant customer information with third-party service providers when necessary to arrange the requested services. These may include:</p>
                            <ul>
                                <li>Hotels and accommodation providers.</li>
                                <li>Train ticket reservation services.</li>
                                <li>Transportation providers and assigned drivers.</li>
                                <li>Safari operators and activity providers.</li>
                                <li>Payment service providers and financial institutions.</li>
                            </ul>
                            <p>We only share information that is relevant and necessary for the particular service being arranged.</p>
                            <p>We do not sell, rent, or trade customers' personal information to third parties for their marketing purposes.</p>
                        </>
                    ),
                },
                {
                    number: 4,
                    title: "Payment Information",
                    content: (
                        <p>
                            Payments may be processed through banks and authorized third-party payment service
                            providers. We do not intentionally collect or store customers' full card numbers,
                            CVV security codes, or other sensitive card authentication information on our own
                            systems. Such information is handled by the relevant payment provider in accordance
                            with its security procedures.
                        </p>
                    ),
                },
                {
                    number: 5,
                    title: "Data Protection and Security",
                    content: (
                        <p>
                            We take reasonable measures to protect personal information against unauthorized
                            access, loss, misuse, disclosure, or alteration. Access to customer information is
                            limited to individuals and service providers who need it for legitimate business and
                            travel arrangements. However, no method of electronic transmission or storage can be
                            guaranteed to be completely secure.
                        </p>
                    ),
                },
                {
                    number: 6,
                    title: "Retention of Information",
                    content: (
                        <p>
                            We retain customer information only for as long as reasonably necessary to manage
                            bookings, provide services, maintain business records, meet legal requirements, and
                            resolve disputes. When personal information is no longer required, we take reasonable
                            steps to securely delete or dispose of it.
                        </p>
                    ),
                },
                {
                    number: 7,
                    title: "Cookies and Website Information",
                    content: (
                        <p>
                            Our website may use cookies or similar technologies to improve website functionality,
                            understand visitor activity, and enhance the user experience. Visitors can manage or
                            disable cookies through their browser settings, although certain website features may
                            not function properly as a result.
                        </p>
                    ),
                },
                {
                    number: 8,
                    title: "Customer Rights",
                    content: (
                        <>
                            <p>Customers may contact us to:</p>
                            <ul>
                                <li>Request information about the personal data we hold.</li>
                                <li>Request correction of inaccurate personal information.</li>
                                <li>Request deletion of personal information where legally permitted and where it is no longer required for legitimate business or legal purposes.</li>
                                <li>Raise questions or concerns about the use of their personal information.</li>
                            </ul>
                        </>
                    ),
                },
                {
                    number: 9,
                    title: "Third-Party Websites and Services",
                    content: (
                        <p>
                            Our website or communications may contain links to third-party websites or services.
                            We are not responsible for the privacy practices, security, or content of external
                            websites. Customers are encouraged to review the privacy policies of those third-party
                            services.
                        </p>
                    ),
                },
                {
                    number: 10,
                    title: "Changes to This Privacy Policy",
                    content: (
                        <p>
                            We reserve the right to update this Privacy Policy when necessary. Any changes will be
                            published on this page with an updated revision date.
                        </p>
                    ),
                },
                {
                    number: 11,
                    title: "Contact Us",
                    content: (
                        <p>
                            For questions or concerns regarding this Privacy Policy, please contact us using the
                            details below.
                        </p>
                    ),
                },
            ]}
        />
    );
}