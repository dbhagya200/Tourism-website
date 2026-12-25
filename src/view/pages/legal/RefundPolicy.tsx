import { LegalLayout } from "./LegalLayout";

export function RefundPolicy() {
    return (
        <LegalLayout
            title="Refund & Cancellation"
            titleAccent="Policy"
            subtitle="The conditions that apply to tour bookings, payments, cancellations, and refunds."
            lastUpdated="24 December 2026"
            showContact
            intro={
                <p>
                    At Ceylon Visit Tours Sri Lanka, we understand that travel plans may change due to
                    unexpected circumstances. This Refund and Cancellation Policy explains the conditions
                    applicable to tour bookings, payments, cancellations, and refunds.
                </p>
            }
            sections={[
                {
                    number: 1,
                    title: "Tour Bookings and Payments",
                    content: (
                        <p>
                            All tours and travel arrangements are customized according to customers' travel dates,
                            preferences, itinerary requirements, and group size. Once the itinerary and quotation
                            have been agreed upon by the customer, the booking can be confirmed according to the
                            agreed arrangements. Depending on the booking requirements, we may request an advance
                            payment, particularly when advance payments are necessary for hotel reservations,
                            train tickets, or other third-party services. For other bookings, customers may be
                            allowed to settle the tour cost in installments or according to an agreed payment
                            schedule. The required payment amounts and payment deadlines will be communicated to
                            the customer before the booking is confirmed.
                        </p>
                    ),
                },
                {
                    number: 2,
                    title: "Advance Payments and Non-Refundable Deposits",
                    content: (
                        <p>
                            Any advance payment or deposit made by a customer to confirm a tour booking or secure
                            travel arrangements is generally non-refundable if the customer voluntarily cancels
                            the booking. Once an advance payment has been received and arrangements have commenced,
                            the advance payment will normally not be returned if the customer decides to cancel
                            the booking. This applies particularly to payments made to secure transportation,
                            accommodation, train tickets, or other travel-related arrangements. Any exceptional
                            refund requests will be reviewed individually, taking into consideration the
                            circumstances of the cancellation and any costs already incurred. Nothing in this
                            policy limits any refund rights that customers may have under applicable law.
                        </p>
                    ),
                },
                {
                    number: 3,
                    title: "Cancellation by the Customer",
                    content: (
                        <>
                            <p>
                                Customers who wish to cancel a confirmed booking must inform Ceylon Visit Tours
                                Sri Lanka as early as possible through our official communication channels.
                                Cancellation requests will be reviewed based on:
                            </p>
                            <ul>
                                <li>The date on which the cancellation request is received.</li>
                                <li>The nature and duration of the booked tour.</li>
                                <li>Services and reservations already arranged.</li>
                                <li>Payments already made to hotels, transport providers, ticketing services, or other third-party suppliers.</li>
                                <li>Any applicable cancellation charges imposed by third-party service providers.</li>
                            </ul>
                        </>
                    ),
                },
                {
                    number: 4,
                    title: "Refund Eligibility for Additional Payments",
                    content: (
                        <p>
                            If a customer has made payments in addition to the initial advance payment, the
                            refund eligibility of those additional payments will be assessed separately. Any
                            applicable refund will take into consideration services already provided,
                            non-refundable reservations, third-party cancellation charges, and other costs
                            already incurred. Payments for services already completed or used are generally
                            non-refundable, except where required by applicable law or otherwise agreed in
                            writing.
                        </p>
                    ),
                },
                {
                    number: 5,
                    title: "Changes to Confirmed Bookings",
                    content: (
                        <p>
                            Customers who wish to change their travel dates, itinerary, number of passengers, or
                            other confirmed arrangements should contact us as early as possible. We will make
                            reasonable efforts to accommodate requested changes, subject to availability.
                            Additional charges may apply if changes result in increased transportation costs,
                            accommodation costs, ticket prices, or other service expenses.
                        </p>
                    ),
                },
                {
                    number: 6,
                    title: "Cancellations by Ceylon Visit Tours Sri Lanka",
                    content: (
                        <p>
                            If we are unable to provide an agreed service due to circumstances within our control,
                            we will communicate with the customer and make reasonable efforts to provide an
                            alternative arrangement or an applicable refund. If a service cannot be provided due
                            to circumstances beyond our reasonable control, we will discuss available alternatives
                            and applicable refunds, taking into consideration payments recovered from relevant
                            service providers and applicable legal requirements.
                        </p>
                    ),
                },
                {
                    number: 7,
                    title: "No-Show and Last-Minute Cancellation",
                    content: (
                        <p>
                            If a customer fails to arrive at the agreed pickup location or does not attend a
                            confirmed tour or service without prior notice, the booking may be treated as a
                            no-show. Refunds for no-show bookings or last-minute cancellations are not guaranteed
                            and will be assessed according to the services reserved, costs incurred, and
                            applicable third-party cancellation conditions.
                        </p>
                    ),
                },
                {
                    number: 8,
                    title: "Refund Processing",
                    content: (
                        <p>
                            Approved refunds will normally be returned through the original payment method
                            wherever reasonably possible. If the original payment method is unavailable, an
                            alternative refund method may be mutually agreed upon. The processing time may
                            depend on the bank, payment provider, and relevant third-party service providers.
                            Any applicable bank or payment processing charges will be communicated to the
                            customer where relevant.
                        </p>
                    ),
                },
                {
                    number: 9,
                    title: "Contact for Cancellations and Refund Requests",
                    content: (
                        <p>
                            All cancellation and refund requests should be directed to us using the contact
                            details below.
                        </p>
                    ),
                },
            ]}
        />
    );
}