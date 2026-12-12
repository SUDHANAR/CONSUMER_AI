"""Verified Indian consumer protection reference material for ConsumerGuard AI.

This module contains curated, plain-language reference facts grounded in the
Consumer Protection Act, 2019 (India), Consumer Protection (E-Commerce) Rules, 2020,
and official Government of India grievance redressal portals. It is injected into
Gemini prompts as verified reference context so the model explains consumer rights
accurately without inventing legal provisions or guaranteeing compensation.
"""

from typing import Dict, List, TypedDict


class ConsumerRight(TypedDict):
    id: str
    title: str
    summary: str
    applies_to: List[str]


class EscalationChannel(TypedDict):
    id: str
    name: str
    role: str
    website: str
    helpline: str
    when_to_use: str
    required_details: List[str]


VERIFIED_CONSUMER_RIGHTS: List[ConsumerRight] = [
    {
        "id": "right-to-safety",
        "title": "Right to Safety",
        "summary": (
            "Protection against goods and services that are hazardous to life and property, "
            "such as unsafe electrical appliances, faulty batteries, or contaminated food."
        ),
        "applies_to": ["defective_product", "safety_hazard", "faulty_appliance"],
    },
    {
        "id": "right-to-be-informed",
        "title": "Right to be Informed",
        "summary": (
            "Right to accurate details about quality, quantity, potency, purity, standard, "
            "warranty terms, return/refund policies, and price of goods or services so consumers "
            "are protected against misleading advertisements and hidden charges."
        ),
        "applies_to": ["misleading_ad", "warranty_claim", "hidden_fees", "rejected_refund"],
    },
    {
        "id": "right-to-choose",
        "title": "Right to Choose",
        "summary": (
            "Right to access a variety of goods and services at competitive prices without "
            "coercive bundling or forced tie-in purchases."
        ),
        "applies_to": ["unfair_trade_practice", "misleading_ad"],
    },
    {
        "id": "right-to-be-heard",
        "title": "Right to be Heard",
        "summary": (
            "Right to register grievances and receive assurance that consumer complaints will "
            "receive fair consideration from sellers, service providers, and grievance officers."
        ),
        "applies_to": ["poor_customer_service", "delayed_delivery", "rejected_refund"],
    },
    {
        "id": "right-to-seek-redressal",
        "title": "Right to Seek Redressal",
        "summary": (
            "Right to seek fair settlement against unfair trade practices, defective goods, "
            "or deficiency in services through Consumer Disputes Redressal Commissions "
            "(District, State, or National level depending on claim value)."
        ),
        "applies_to": [
            "defective_product",
            "warranty_claim",
            "rejected_refund",
            "delayed_delivery",
            "poor_customer_service",
        ],
    },
    {
        "id": "right-to-consumer-education",
        "title": "Right to Consumer Awareness",
        "summary": (
            "Right to acquire knowledge and skills to make informed consumer decisions and "
            "understand grievance escalation pathways."
        ),
        "applies_to": ["general"],
    },
]

VERIFIED_KEY_CONCEPTS: Dict[str, str] = {
    "Consumer Protection Act, 2019": (
        "India's primary consumer protection law replacing the 1986 Act. It covers both "
        "offline and online (e-commerce) transactions, establishes the Central Consumer "
        "Protection Authority (CCPA), introduces product liability concepts, and provides "
        "mediation and e-filing options."
    ),
    "Defect vs. Deficiency in Service": (
        "A 'defect' refers to a fault, imperfection, or shortcoming in the quality, quantity, "
        "potency, purity, or standard of goods. A 'deficiency' refers to any fault, imperfection, "
        "shortcoming, or inadequacy in the quality, nature, and manner of performance of a service "
        "(such as delayed delivery, poor repair service, or unresponsive customer support)."
    ),
    "Unfair Trade Practice & Misleading Advertisement": (
        "Includes falsely claiming goods or services have a particular standard, quality, grade, "
        "warranty, or benefit, refusing to take back defective goods or withdraw deficient services "
        "as promised, or charging undisclosed fees."
    ),
    "E-Commerce Rules, 2020 (Key Expectations)": (
        "Online marketplaces and e-commerce entities operating in India are expected to display "
        "clear return, refund, exchange, warranty, and grievance officer contact details, "
        "acknowledge consumer complaints promptly (typically within 48 hours), and work toward "
        "resolution within one month."
    ),
    "Three-Tier Redressal Commissions": (
        "Formal consumer disputes can be filed at the District Consumer Disputes Redressal "
        "Commission (for claims up to Rs. 50 lakh), State Commission (above Rs. 50 lakh up to "
        "Rs. 2 crore), or National Commission / NCDRC (above Rs. 2 crore), based on the value "
        "paid for the goods or services."
    ),
}

OFFICIAL_ESCALATION_CHANNELS: List[EscalationChannel] = [
    {
        "id": "company-grievance",
        "name": "Brand / Seller Grievance Officer",
        "role": "First-level formal written escalation before external portals.",
        "website": "Check the seller's or brand's official Contact / Grievance Officer page",
        "helpline": "Official customer care / grievance email on invoice or website",
        "when_to_use": (
            "Always send a clear written complaint with invoice, defect evidence, and a reasonable "
            "response deadline (e.g., 7–14 days) so you have documented proof of escalation."
        ),
        "required_details": [
            "Invoice / order ID and purchase date",
            "Previous support ticket numbers",
            "Photos/videos or service job-sheet evidence",
            "Specific remedy requested (repair, replacement, or refund)",
        ],
    },
    {
        "id": "nch-ingram",
        "name": "National Consumer Helpline (NCH / INGRAM)",
        "role": "Government of India pre-litigation consumer grievance portal (Department of Consumer Affairs).",
        "website": "https://consumerhelpline.gov.in",
        "helpline": "1915 (Toll-free) or WhatsApp / NCH App",
        "when_to_use": (
            "When the company/seller fails to resolve your issue within a reasonable time or rejects "
            "a valid warranty/refund claim. NCH forwards the complaint to the company for pre-litigation resolution."
        ),
        "required_details": [
            "Company name, sector, and contact details",
            "Invoice/receipt and transaction value",
            "Brief chronological summary and complaint letter",
            "Supporting PDF/image attachments",
        ],
    },
    {
        "id": "e-jagriti-edaakhil",
        "name": "e-Jagriti / e-Daakhil (Consumer Commission Filing)",
        "role": "Official online filing portals for District, State, and National Consumer Commissions.",
        "website": "https://e-jagriti.gov.in (and https://edaakhil.nic.in)",
        "helpline": "Commission registry helpdesk listed on portal",
        "when_to_use": (
            "If company escalation and NCH pre-litigation fail to resolve the dispute and you wish "
            "to file a formal consumer complaint before the appropriate Consumer Commission."
        ),
        "required_details": [
            "Copies of invoice, warranty card, and payment proof",
            "Written complaint / notice sent to opposite party and proof of delivery",
            "Chronological timeline of events and relief sought",
            "Index of documents and complainant affidavit/verification",
        ],
    },
    {
        "id": "rbi-cms",
        "name": "RBI Complaint Management System (Payment / Banking Disputes)",
        "role": "Integrated Ombudsman portal for failed refunds, card chargebacks, or UPI/bank disputes.",
        "website": "https://cms.rbi.org.in",
        "helpline": "14448 (RBI Contact Centre)",
        "when_to_use": (
            "When a refund was approved or a transaction failed, or a merchant refuses a valid "
            "reversal and your bank/payment provider has not resolved it within 30 days."
        ),
        "required_details": [
            "Transaction reference / UTR / card dispute ID",
            "Written complaint submitted to your bank/payment app and its response",
            "Merchant cancellation/refund confirmation",
        ],
    },
]


def format_reference_material_for_prompt() -> str:
    """Return verified Indian consumer protection reference text for Gemini system context."""
    lines: List[str] = [
        "VERIFIED INDIAN CONSUMER PROTECTION REFERENCE MATERIAL (GROUND TRUTH):",
        "Use ONLY these verified principles and official portals when explaining Indian consumer rights.",
        "Do NOT invent section numbers, deadlines, or legal citations outside this reference.",
        "Never guarantee warranty approval, refunds, or financial compensation.",
        "",
        "1. Fundamental Consumer Rights (Consumer Protection Act, 2019):",
    ]
    for right in VERIFIED_CONSUMER_RIGHTS:
        lines.append(f"- {right['title']}: {right['summary']}")

    lines.append("")
    lines.append("2. Key Verified Legal & Regulatory Concepts:")
    for concept, desc in VERIFIED_KEY_CONCEPTS.items():
        lines.append(f"- {concept}: {desc}")

    lines.append("")
    lines.append("3. Official Escalation Channels:")
    for ch in OFFICIAL_ESCALATION_CHANNELS:
        lines.append(
            f"- {ch['name']} ({ch['website']} | Helpline: {ch['helpline']}): {ch['when_to_use']}"
        )

    return "\n".join(lines)
