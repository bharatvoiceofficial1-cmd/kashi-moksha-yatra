import { useState, useEffect } from "react"
import OverstoryStudioLanding from "./components/overstory-studio-landing"

const PACKAGES = [
  "Triple Sharing (₹8,799 / person)",
  "Double Sharing (₹8,999 / person)",
  "Solo Traveller (₹9,499 / person)",
]

const BATCHES = [
  "First Trip (19 to 22 Jan 2027)",
  "Second Trip (27 to 30 Jan 2027)",
  "Third Trip (02 to 05 Feb 2027)",
  "Fourth Trip (10 to 13 Feb 2027)",
]

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[1])
  const [selectedBatch, setSelectedBatch] = useState(BATCHES[0])
  const [name, setName] = useState("")
  const [contact, setContact] = useState("")
  const [travellers, setTravellers] = useState("2")
  const [submitted, setSubmitted] = useState(false)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const handleBook = (from: string) => {
    if (from.includes("Triple")) setSelectedPkg(PACKAGES[0])
    else if (from.includes("Double")) setSelectedPkg(PACKAGES[1])
    else if (from.includes("Solo")) setSelectedPkg(PACKAGES[2])
    setSubmitted(false)
    setModalOpen(true)
  }

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      setCopiedKey(null)
    }
  }

  const waMessage = encodeURIComponent(
    `Har Har Mahadev! I want to book Kashi Moksha Yatra.\nName: ${name || "Pilgrim"}\nContact: ${contact || "N/A"}\nPackage: ${selectedPkg}\nBatch: ${selectedBatch}\nTravellers: ${travellers}`
  )

  return (
    <>
      <OverstoryStudioLanding
        brand="Kashi Moksha Yatra"
        season="autumn"
        seed={23}
        status="4 Days · 10 Sacred Stops · Group Tour"
        links={[
          { label: "Departures", href: "#work" },
          { label: "Itinerary", href: "#services" },
          { label: "Yatra Days", href: "#process" },
          { label: "Pricing", href: "#pricing" },
          { label: "FAQ", href: "#faq" },
        ]}
        hero={{
          lead: "Kashi Darshan For",
          words: ["Devotion", "Moksha", "Ganga", "Kashi"],
          tail: "Seekers.",
          trusted: "Where every ghat tells a story of moksha",
          cue: "Scroll to begin your 4-day Kashi yatra",
        }}
        logos={[
          { name: "Vishwanath", mark: "scribe", type: "serif" },
          { name: "Dashashwamedh", mark: "slash", type: "heavy" },
          { name: "Sankat Mochan", mark: "watch", type: "heavy" },
          { name: "Sarnath", mark: "knot", type: "sans" },
          { name: "Namo Ghat", mark: "venn", type: "sans" },
        ]}
        manifesto={{
          kicker: "Varanasi · The Timeless City",
          text: "Nestled along the sacred banks of the River Ganges in Uttar Pradesh, Varanasi [team] is one of the oldest living cities in the world—four days of guided darshan, comfortable hotel stay, and devotion.",
        }}
        stats={[
          { value: 4, suffix: " Days", label: "Curated Kashi Darshan Group Tour" },
          { value: 10, label: "Sacred Temples & Ghats Covered" },
          { value: 8799, prefix: "₹", label: "Starting rate per person (Triple)" },
          { value: 3500, prefix: "₹", label: "Advance per person to confirm" },
        ]}
        services={{
          kicker: "4-Day Schedule & Package Details",
          title: "Every ghat, temple, and inclusion planned.",
          text: "From Kashi Vishwanath Jyotirlinga and evening Ganga Aarti to Subah-e-Banaras, Sarnath, and Namo Ghat.",
          items: [
            {
              title: "Day 01 · Shiva",
              art: "brand",
              time: "Morning to Evening",
              text: "Arrival & hotel check-in, Kashi Vishwanath Jyotirlinga Darshan (9:00 AM), Kal Bhairav Mandir (4:00 PM), and Dashashwamedh Ghat Ganga Aarti.",
              tags: ["Vishwanath", "Kal Bhairav", "Ganga Aarti"],
            },
            {
              title: "Day 02 · Shakti",
              art: "product",
              time: "4:50 AM to Night",
              text: "Subah-e-Banaras at Assi Ghat (4:50 AM), Sankat Mochan Hanuman (9:00 AM), Durga Temple, and BHU New Vishwanath Temple.",
              tags: ["Assi Ghat", "Sankat Mochan", "Durga Mandir", "BHU"],
            },
            {
              title: "Day 03 · Sarnath",
              art: "site",
              time: "8:00 AM to Night",
              text: "Visit the grand Swarved Mahamandir meditation temple (8:00 AM) and walk the sacred grounds of Sarnath where Buddha gave his first sermon.",
              tags: ["Swarved Mahamandir", "Sarnath", "Overnight Stay"],
            },
            {
              title: "Day 04 · Farewell",
              art: "system",
              time: "9:00 AM to Evening",
              text: "Peaceful morning at Ramnagar Fort (9:00 AM), afternoon visit to Namo Ghat (2:00 PM), and evening departure with blessings.",
              tags: ["Ramnagar Fort", "Namo Ghat", "Departure"],
            },
            {
              title: "Inclusions & Exclusions",
              art: "code",
              time: "All 4 Days",
              text: "Includes hotel stay, darshan assistance, Ganga Aarti, group vehicle, driver/fuel/tolls & coordinator. Excludes entry tickets, boat rides, unmentioned meals & travel to Varanasi.",
              tags: ["Hotel Stay", "Group Vehicle", "Coordinator"],
            },
          ],
        }}
        work={{
          kicker: "Scheduled Group Departures",
          title: "Four 4-day batches in Jan & Feb 2027.",
          next: "Reserve your seat with ₹3,500 advance per person",
          items: [
            {
              client: "First Trip",
              mark: "scribe",
              kind: "4 Days Group Tour",
              title: "19 to 22 January 2027 · Kashi Darshan across all 10 sacred stops.",
              metric: "10",
              metricLabel: "temples & ghats covered",
              year: "Jan 2027",
              mock: "doc",
              tint: ["#f1e6d2", "#c9702a"],
            },
            {
              client: "Second Trip",
              mark: "slash",
              kind: "4 Days Group Tour",
              title: "27 to 30 January 2027 · Guided darshan, comfortable hotel & Ganga Aarti.",
              metric: "₹3,500",
              metricLabel: "advance per person to book",
              year: "Jan 2027",
              mock: "chat",
              tint: ["#e9e2cf", "#c9a865"],
            },
            {
              client: "Third Trip",
              mark: "watch",
              kind: "4 Days Group Tour",
              title: "02 to 05 February 2027 · Kashi Vishwanath, Sarnath & Namo Ghat.",
              metric: "4 Days",
              metricLabel: "comfortable hotel stay",
              year: "Feb 2027",
              mock: "dashboard",
              tint: ["#cfe3d8", "#86b49a"],
            },
            {
              client: "Fourth Trip",
              mark: "venn",
              kind: "4 Days Group Tour",
              title: "10 to 13 February 2027 · Travel, Devotion & Moksha with our team.",
              metric: "₹8,799",
              metricLabel: "starting per person rate",
              year: "Feb 2027",
              mock: "mobile",
              tint: ["#e6d9e4", "#b48aa8"],
            },
          ],
        }}
        process={{
          kicker: "Yatra Route & Booking",
          title: "Four sacred days, step by step.",
          steps: [
            {
              name: "Day 01",
              when: "Morning to Evening",
              title: "Kashi Vishwanath & Ganga Aarti",
              text: "Arrival & hotel check-in, 9:00 AM Kashi Vishwanath Jyotirlinga darshan, 4:00 PM Kal Bhairav Mandir, and grand evening Ganga Aarti at Dashashwamedh Ghat.",
            },
            {
              name: "Day 02",
              when: "4:50 AM to Night",
              title: "Temples of Strength & Shakti",
              text: "4:50 AM Subah-e-Banaras at Assi Ghat, 9:00 AM Sankat Mochan Hanuman Mandir, Maa Durga Temple, and BHU New Vishwanath Temple.",
            },
            {
              name: "Day 03",
              when: "8:00 AM to Night",
              title: "Swarved Mahamandir & Sarnath",
              text: "8:00 AM visit to Swarved Mahamandir meditation temple, followed by Sarnath where Buddha gave his first sermon, and overnight stay in Varanasi.",
            },
            {
              name: "Day 04",
              when: "9:00 AM to Evening",
              title: "Ramnagar Fort & Namo Ghat",
              text: "9:00 AM morning visit to Ramnagar Fort by the Ganga, 2:00 PM Namo Ghat, and evening departure with blessings. Har Har Mahadev!",
            },
          ],
        }}
        quotes={null}
        currency="₹"
        pricing={{
          kicker: "Package Pricing",
          title: "Simple per-person group rates.",
          text: "Pay ₹3,500 per person advance to confirm your seat. Remaining amount is payable at hotel check-in.",
          quarterlyNote: "Advance booking is ₹3,500 per person for all sharing tiers.",
          plans: [
            {
              name: "Triple Sharing",
              price: 8799,
              unit: "/person",
              text: "3 persons in one room (discounted from ₹9,000). Comfortable hotel stay & all 10 sightseeing stops.",
              features: [
                "3 persons in one hotel room",
                "Kashi Vishwanath darshan assistance",
                "Ganga Aarti & all 10 stops",
                "Group vehicle & coordinator support",
              ],
              cta: "Select Triple Sharing",
            },
            {
              name: "Double Sharing",
              price: 8999,
              unit: "/person",
              text: "2 persons in one room. Ideal for couples, family members, or friends travelling together.",
              features: [
                "2 persons in one hotel room",
                "Kashi Vishwanath darshan assistance",
                "Ganga Aarti & all 10 stops",
                "Group vehicle & coordinator support",
              ],
              cta: "Select Double Sharing",
              featured: true,
              badge: "Most chosen",
            },
            {
              name: "Solo Traveller",
              price: 9499,
              unit: "/person",
              text: "Group sharing basis with same-gender travellers. Room allocation managed by Kashi Moksha Yatra.",
              features: [
                "Same-gender room sharing",
                "Kashi Vishwanath darshan assistance",
                "Ganga Aarti & all 10 stops",
                "Group vehicle & coordinator support",
              ],
              cta: "Select Solo Traveller",
            },
          ],
        }}
        faq={{
          kicker: "Before You Ask",
          title: "Common yatra questions, answered.",
          text: "Everything you need to know about booking, room sharing, inclusions, and stops.",
          items: [
            {
              q: "How do I confirm my yatra seat?",
              a: "Pay ₹3,500 per person advance to Mahima Enterprises (UCO Bank A/C 33900210000779, IFSC UCBA0003390, or UPI: rajkumarvishwakarma1689-2@okhdfcbank), share your payment screenshot on WhatsApp (+91 9696774201 or +91 7607802924), and receive your booking confirmation. The remaining amount is payable at hotel check-in.",
            },
            {
              q: "How does room sharing work?",
              a: "Double (₹8,999) and Triple (₹8,799) sharing rooms are provided as per your selected package. Solo travellers (₹9,499) may share a room with same-gender travellers, and all room allocation is managed by Kashi Moksha Yatra.",
            },
            {
              q: "What is included in the package?",
              a: "Hotel accommodation (as per sharing), Kashi Vishwanath darshan assistance, Ganga Aarti at Dashashwamedh Ghat, all sightseeing as per the 4-day itinerary, group vehicle, driver allowance, fuel & tolls, and trip coordinator support.",
            },
            {
              q: "What is not included?",
              a: "Entry tickets and special darshan fees, boat ride charges, meals not mentioned in the plan, personal expenses, travel to and from Varanasi, and any extra vehicle or transfer charges are excluded.",
            },
            {
              q: "Which 10 sacred stops are covered?",
              a: "Kashi Vishwanath Temple, Dashashwamedh Ghat (Ganga Aarti), Kal Bhairav Mandir, Sankat Mochan Hanuman Temple (plus 4:50 AM Subah-e-Banaras at Assi Ghat), Durga Temple, BHU Vishwanath Temple, Swarved Mahamandir, Sarnath, Ramnagar Fort, and Namo Ghat.",
            },
          ],
        }}
        cta={{
          title: "Har Har Mahadev. Reserve your Kashi Yatra.",
          text: "Pay ₹3,500 per person advance via UPI or UCO Bank, share your screenshot on WhatsApp, and receive instant confirmation.",
          button: "Book & Pay Advance",
        }}
        email="kashimokshayatratravelingagency@gmail.com"
        footer={{
          city: "Varanasi",
          timeZone: "Asia/Kolkata",
          note: "Travel • Devotion • Moksha — May your Kashi yatra bring peace, devotion and moksha.",
          columns: [
            {
              title: "Yatra",
              links: [
                { label: "Departures", href: "#work" },
                { label: "Itinerary", href: "#services" },
                { label: "Route", href: "#process" },
                { label: "Pricing", href: "#pricing" },
              ],
            },
            {
              title: "WhatsApp",
              links: [
                {
                  label: "+91 9696774201",
                  href: "https://wa.me/919696774201?text=Har%20Har%20Mahadev!%20I%20would%20like%20to%20inquire%20about%20Kashi%20Moksha%20Yatra.",
                },
                {
                  label: "+91 7607802924",
                  href: "https://wa.me/917607802924?text=Har%20Har%20Mahadev!%20I%20would%20like%20to%20inquire%20about%20Kashi%20Moksha%20Yatra.",
                },
                {
                  label: "@kashimokshayatra1",
                  href: "https://instagram.com/kashimokshayatra1",
                },
              ],
            },
            {
              title: "Payment",
              links: [
                { label: "Mahima Enterprises", href: "#pricing" },
                { label: "UCO Bank · 33900210000779", href: "#pricing" },
                { label: "IFSC · UCBA0003390", href: "#pricing" },
              ],
            },
          ],
        }}
        onBook={handleBook}
        onSubscribe={async () => {
          setModalOpen(true)
          return true
        }}
      />

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kmy-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false)
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(16, 21, 13, 0.72)",
            backdropFilter: "blur(6px)",
            display: "grid",
            placeItems: "center",
            padding: "16px",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "760px",
              background: "#f4f6f0",
              color: "#10150d",
              borderRadius: "20px",
              padding: "clamp(20px, 4vw, 34px)",
              boxShadow: "0 24px 70px rgba(0,0,0,0.35)",
              display: "grid",
              gap: "20px",
              position: "relative",
              fontFamily: '"Inter", system-ui, sans-serif',
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <div>
                <p style={{ margin: 0, fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#a5451a" }}>
                  Simple 3-Step Confirmation
                </p>
                <h2 id="kmy-modal-title" style={{ margin: "4px 0 0", fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 700 }}>
                  Book &amp; Pay ₹3,500 Advance
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={() => setModalOpen(false)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  border: "1px solid rgba(16,21,13,0.18)",
                  background: "#ffffff",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
                gap: "18px",
                alignItems: "start",
              }}
            >
              {/* Left: QR + Bank Details */}
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(16,21,13,0.12)",
                  borderRadius: "14px",
                  padding: "16px",
                  display: "grid",
                  gap: "12px",
                }}
              >
                <div style={{ display: "grid", justifyItems: "center", gap: "6px", padding: "10px", border: "2px dashed #f1b24a", borderRadius: "12px" }}>
                  <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Scan to Pay · PhonePe · GPay · Paytm
                  </span>
                  <img
                    src="/assets/upi-qr.png"
                    alt="UPI QR code for rajkumarvishwakarma1689-2@okhdfcbank"
                    width={160}
                    height={160}
                    style={{ width: "160px", height: "160px", objectFit: "contain" }}
                  />
                </div>

                <div style={{ display: "grid", gap: "8px", fontSize: "13px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", borderBottom: "1px dashed rgba(16,21,13,0.14)", paddingBottom: "6px" }}>
                    <span style={{ color: "#4b5546" }}>Account Name</span>
                    <strong>MAHIMA ENTERPRISES</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", borderBottom: "1px dashed rgba(16,21,13,0.14)", paddingBottom: "6px" }}>
                    <span style={{ color: "#4b5546" }}>Bank</span>
                    <strong>UCO BANK</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", borderBottom: "1px dashed rgba(16,21,13,0.14)", paddingBottom: "6px" }}>
                    <span><span style={{ color: "#4b5546" }}>A/C:</span> <strong>33900210000779</strong></span>
                    <button type="button" onClick={() => copyValue("ac", "33900210000779")} style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid rgba(16,21,13,0.2)", background: "#f4f6f0", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                      {copiedKey === "ac" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", borderBottom: "1px dashed rgba(16,21,13,0.14)", paddingBottom: "6px" }}>
                    <span><span style={{ color: "#4b5546" }}>IFSC:</span> <strong>UCBA0003390</strong></span>
                    <button type="button" onClick={() => copyValue("ifsc", "UCBA0003390")} style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid rgba(16,21,13,0.2)", background: "#f4f6f0", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                      {copiedKey === "ifsc" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <span style={{ overflowWrap: "anywhere" }}><span style={{ color: "#4b5546" }}>UPI:</span> <strong>rajkumarvishwakarma1689-2@okhdfcbank</strong></span>
                    <button type="button" onClick={() => copyValue("upi", "rajkumarvishwakarma1689-2@okhdfcbank")} style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid rgba(16,21,13,0.2)", background: "#f4f6f0", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                      {copiedKey === "upi" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Booking Form + WhatsApp Direct */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(16,21,13,0.12)",
                  borderRadius: "14px",
                  padding: "16px",
                  display: "grid",
                  gap: "12px",
                }}
              >
                <label style={{ display: "grid", gap: "4px", fontSize: "13px", fontWeight: 600 }}>
                  Your Name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    style={{ minHeight: "42px", padding: "8px 12px", borderRadius: "8px", border: "1px solid rgba(16,21,13,0.2)", fontSize: "16px" }}
                  />
                </label>
                <label style={{ display: "grid", gap: "4px", fontSize: "13px", fontWeight: 600 }}>
                  Phone or Email
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 ..."
                    style={{ minHeight: "42px", padding: "8px 12px", borderRadius: "8px", border: "1px solid rgba(16,21,13,0.2)", fontSize: "16px" }}
                  />
                </label>
                <label style={{ display: "grid", gap: "4px", fontSize: "13px", fontWeight: 600 }}>
                  Package
                  <select
                    value={selectedPkg}
                    onChange={(e) => setSelectedPkg(e.target.value)}
                    style={{ minHeight: "42px", padding: "8px 12px", borderRadius: "8px", border: "1px solid rgba(16,21,13,0.2)", fontSize: "15px", background: "#ffffff" }}
                  >
                    {PACKAGES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "8px" }}>
                  <label style={{ display: "grid", gap: "4px", fontSize: "13px", fontWeight: 600 }}>
                    Batch
                    <select
                      value={selectedBatch}
                      onChange={(e) => setSelectedBatch(e.target.value)}
                      style={{ minHeight: "42px", padding: "8px 10px", borderRadius: "8px", border: "1px solid rgba(16,21,13,0.2)", fontSize: "14px", background: "#ffffff" }}
                    >
                      {BATCHES.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </label>
                  <label style={{ display: "grid", gap: "4px", fontSize: "13px", fontWeight: 600 }}>
                    Seats
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      style={{ minHeight: "42px", padding: "8px 10px", borderRadius: "8px", border: "1px solid rgba(16,21,13,0.2)", fontSize: "16px" }}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  style={{
                    minHeight: "44px",
                    borderRadius: "10px",
                    border: 0,
                    background: "#10150d",
                    color: "#f4f6f0",
                    fontWeight: 600,
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  Confirm Inquiry Details
                </button>

                {submitted && (
                  <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#3d6a12" }}>
                    Har Har Mahadev! Click WhatsApp below to send your details &amp; ₹3,500 advance screenshot.
                  </p>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <a
                    href={`https://wa.me/919696774201?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      minHeight: "42px",
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "10px",
                      background: "#f1b24a",
                      color: "#10150d",
                      fontWeight: 700,
                      fontSize: "13px",
                      textDecoration: "none",
                      textAlign: "center",
                      padding: "0 8px",
                    }}
                  >
                    WhatsApp +91 9696774201
                  </a>
                  <a
                    href={`https://wa.me/917607802924?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      minHeight: "42px",
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "10px",
                      border: "1px solid rgba(16,21,13,0.25)",
                      color: "#10150d",
                      fontWeight: 600,
                      fontSize: "13px",
                      textDecoration: "none",
                      textAlign: "center",
                      padding: "0 8px",
                    }}
                  >
                    WhatsApp +91 7607802924
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
