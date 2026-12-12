# Sample Demo Scenarios for ConsumerGuard AI

Use these realistic scenarios alongside `sample_invoice_aerobook.pdf` and `sample_warranty_terms.pdf` to test the end-to-end multimodal workflow once `GEMINI_API_KEY` is configured in `backend/.env`.

## Scenario 1: Rejected Laptop Battery Warranty (Multimodal PDF + Image Test)
- **Purchase Mode:** Online
- **Files to upload:** `sample_invoice_aerobook.pdf`, `sample_warranty_terms.pdf`, `sample_damage_photo.png`
- **Complaint Text:**
  > I purchased an AeroBook Pro 14 laptop from ApexMart India on 15 March 2026 under invoice INV-2026-88412 for INR 64,999. On 20 November 2026, the battery began swelling and pushed the trackpad upward. The authorized service centre verbally rejected my warranty claim saying batteries are not covered after 6 months, even though my warranty card states 12 months standard hardware warranty and there is no physical or liquid damage.
- **Recommended Language / Tone:** `English` / `Firm` (then test regenerating in `Hindi` or `Tamil` on the Complaint Letter page).
