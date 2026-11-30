"""Content for the Studio Ayena / Mirror Mavericks UDYAMITA 2K26 proposal."""

from build_proposal import Doc, LEFT, RIGHT, wrap

CONTACT = "______________________ (to be filled)"
EMAIL = "______________________ (to be filled)"
MENTOR = "______________________ (to be filled)"

TEAM = [
    ["1", "Lakshya Singh", "BBA, III Year", "Team Leader - strategy, financial model, pricing and checkout logic, judge presentation"],
    ["2", "Ishika Tyagi", "BBA, III Year", "Main Head - brand identity, catalogue curation, product and photography, marketing plan"],
    ["3", "Kirti Tiwari", "BBA, III Year", "Sub Head - digital storefront (configurator, cart, checkout), operations and logistics"],
    ["4", "Ashray Jain", "BBA, III Year", "Participant - market research, competitor study, artisan sourcing, stall demonstration"],
]


def build(out_path):
    d = Doc(out_path)

    # ---------------------------------------------------------------- cover
    d.y = 742
    d._text(LEFT, 742, "TEERTHANKER MAHAVEER UNIVERSITY, MORADABAD", 12, bold=True)
    d.y = 724
    d._text(LEFT, 724, "TEERTHANKER MAHAVEER INSTITUTE OF MANAGEMENT AND TECHNOLOGY (TMIMT)", 10.5, bold=True)
    d.y = 700
    d._text(LEFT, 700, "UDHYAMITA 2K26 - \u201cFROM IDEAS TO IMPACT\u201d", 12, bold=True)
    d.y = 682
    d._text(LEFT, 682, "STUDENT BUSINESS PROPOSAL", 12, bold=True)
    d._rule(LEFT, 672, RIGHT, 0.8, 0.4)
    d.y = 656
    d._text(LEFT, 656, "Date: 02 December 2026        Venue: TMIMT Campus, TMU, Moradabad", 10.5, italic=True)

    d.y = 620
    d._text(LEFT, 620, "Submitted by", 9.5, italic=True)
    d.y = 600
    d._text(LEFT, 600, "TEAM MIRROR MAVERICKS", 15, bold=True)
    d.y = 582
    d._text(LEFT, 582, "Venture: STUDIO AYENA - a bespoke mirror atelier and online mirror house", 10.5)

    d.y = 552
    d._rule(LEFT, 552, RIGHT, 0.5, 0.7)
    d.y = 534
    d._text(LEFT, 534, "At a glance", 10.5, bold=True)
    glance = [
        ("Team / group name", "Mirror Mavericks"),
        ("Business / venture name", "Studio Ayena"),
        ("Product / service", "Made-to-order mirrors and authenticated antique mirrors, sold direct online with a live 3D-style configurator"),
        ("Category", "Luxury home decor - mirrors and bespoke interior objects"),
        ("Base", "Moradabad, Uttar Pradesh (brass and glass craft cluster)"),
        ("Average order value", "Rs. 3,45,000, range Rs. 1,89,000 to Rs. 18,90,000"),
        ("Stage", "Pilot - working website prototype, 1:6 scale model and material board ready"),
        ("Team strength", "4 members - strategy, brand, technology, research"),
    ]
    for label, value in glance:
        d.need(20)
        d.y -= 16
        d._text(LEFT, d.y, label, 9.6, bold=True)
        lines = wrap(value, 9.6, RIGHT - 190)
        for i, line in enumerate(lines):
            d._text(LEFT + 150, d.y - i * 12.4, line, 9.6)
        d.y -= (len(lines) - 1) * 12.4

    d.y -= 14
    d._text(
        LEFT,
        d.y,
        "All figures in this proposal are in Indian Rupees (Rs.) and are the team's own working estimates unless stated otherwise.",
        9,
        italic=True,
    )

    d.y -= 34
    d._text(LEFT, d.y, "What is inside", 10.5, bold=True)
    d.y -= 8
    d._rule(LEFT, d.y, RIGHT, 0.5, 0.7)
    contents = [
        ("Part A", "Team and business details, member roles", "Page 2"),
        ("Part B, 1-4", "Identity, problem, solution, product and craft", "Page 3"),
        ("Part B, 5-9", "USP, customers, market, revenue model, marketing", "Page 5"),
        ("Part B, 10-12", "Financial feasibility, sustainability, growth plan", "Page 7"),
        ("Part C-D", "Prototype, demonstration script, supporting documents", "Page 10"),
        ("Part E-F", "Team declaration and judges' sheet", "Page 11"),
    ]
    for tag, title, page in contents:
        d.y -= 17
        d._text(LEFT, d.y, tag, 9.6, bold=True)
        d._text(LEFT + 74, d.y, title, 9.6)
        d._text(RIGHT - 48, d.y, page, 9.6, italic=True)

    # ---------------------------------------------------------------- Part A
    d.new_page()
    d.title("PART A: TEAM AND BUSINESS DETAILS", 11.5)
    d.space(2)
    rows = [
        ("Team / Group Name", "Mirror Mavericks"),
        ("Business / Venture Name", "Studio Ayena"),
        ("Product / Service Name", "Studio Ayena - mirrors, made to measure (online + atelier)"),
        ("Stall Number (if allotted)", "To be allotted by the organising committee"),
        ("University/College", "Teerthanker Mahaveer University, Moradabad - TMIMT"),
        ("Programme and Year", "BBA, III Year (all four members)"),
        ("Faculty Mentor (if any)", MENTOR),
        ("Contact Number of Team Leader", CONTACT),
        ("Email ID", EMAIL),
    ]
    for label, value in rows:
        d.field(label, value, 10.2)
        d.space(1.5)

    d.space(6)
    d.subtitle("Details of Team Members", 10.6)
    d.space(2)
    d.table(
        [
            ("S. No.", 38),
            ("Name of Team Member", 104),
            ("Programme / Year", 84),
            ("Role / Responsibility", 278),
        ],
        TEAM,
        size=9.3,
    )
    d.para(
        "Roles are functional, not hierarchical: the leader owns the numbers and the pitch, the main head owns "
        "the brand and the catalogue, the sub head owns the website and fulfilment, and the participant owns "
        "research and the stall floor. Every member can run the configurator demonstration unaided.",
        size=9.8,
        italic=True,
    )

    # ---------------------------------------------------------------- 1
    d.new_page()
    d.title("PART B: BUSINESS PROPOSAL", 11.5)
    d.space(4)
    d.subtitle("1. BUSINESS IDENTITY")

    d.label("Business / venture name:", 10.3)
    d.para("Studio Ayena.", indent=14)
    d.label("Tagline:", 10.3)
    d.para("\u201cA room is not finished until it can see itself.\u201d", indent=14, italic=True)
    d.label("Nature of business:", 10.3)
    d.para(
        "Design-led luxury mirror house. Studio Ayena sells two things under one brand: a curated catalogue of "
        "authenticated and contemporary mirrors, and made-to-order bespoke commissions that a customer designs on "
        "our website by choosing the silhouette, the exact height and width in centimetres, the metal finish, the "
        "carved border, the glass, the storage and the lighting.",
        indent=14,
    )
    d.label("Brief introduction (what the venture does):", 10.3)
    d.para(
        "Studio Ayena is an online-first mirror atelier. A customer opens the site, chooses one of six pre-built "
        "mirrors or starts from a blank commission, and then watches a single mirror model change live as they set "
        "dimensions, frame, border, glass, shelves, drawers, backlighting and an engraved inscription. The price "
        "recalculates with every choice. They reserve the commission with a 25% deposit; our draughtsman sends "
        "elevation drawings within five days; the piece is carved, gilded and silvered by artisans in Moradabad, "
        "Saharanpur and Firozabad; and it arrives crated, insured and installed by white-glove delivery. Ten "
        "finished pieces sit in the catalogue for customers who want something to arrive in a fortnight rather "
        "than a season.",
        indent=14,
    )

    # ---------------------------------------------------------------- 2
    d.title("2. PROBLEM IDENTIFICATION")
    d.label("Problem / need identified:", 10.3)
    d.para(
        "In India, buying a good mirror is strangely difficult. The market is split in two. At one end sit "
        "imported designer brands and luxury decor portals, where a large mirror costs Rs. 2-8 lakh, arrives in "
        "three to five months and comes in the sizes somebody in another country decided on. At the other end sit "
        "the local karigar market and glass shops, where a mirror can be made to size cheaply but with no design "
        "language, no warranty, no proof of materials and no delivery or installation you can rely on. Between "
        "those two ends there is almost nothing: no brand that offers exact dimensions, visible pricing and a real "
        "guarantee at the same time.",
        indent=14,
    )
    d.para(
        "Two smaller frictions make it worse. First, mirrors are the last thing a household buys and the first "
        "thing a visitor notices, so they are usually chosen in a hurry from whatever is in stock. Second, nobody "
        "can see the finished piece before it is made, so buyers avoid commissioning at all. The result is that "
        "the highest-impact object in a room is the one people settle for.",
        indent=14,
    )
    d.label("Who experiences this problem and in what situation?", 10.3)
    d.bullet("Homeowners aged 30-55 who are renovating an apartment or villa and have already spent on flooring, lighting and furniture, and now cannot find a mirror that fits the wall they had planned for.", indent=6)
    d.bullet("Interior designers and architects who need a specified size, a specified finish and a delivery date they can put in a client contract, and who currently lose days chasing karigars.", indent=6)
    d.bullet("Boutique hotels, restaurants, salons and wedding venues that buy eight to twenty mirrors at once and need them identical, safe to install and replaceable.", indent=6)
    d.bullet("NRI families furnishing a home in India from abroad, who need a supplier who will invoice in rupees, send photographs at every stage and install without them being present.", indent=6)

    # ---------------------------------------------------------------- 3
    d.title("3. PROPOSED SOLUTION")
    d.label("Describe your proposed solution:", 10.3)
    d.para(
        "We have built the missing middle as a product. The website itself is the solution: a customer configures "
        "one mirror, live, and sees storage, lighting and carved borders appear on the model as they select them. "
        "They set height and width with sliders or by typing exact centimetres and the model re-proportions to "
        "match. The price, the deposit and the lead time update in the same movement. When they reserve, the brief "
        "goes to the atelier as a specification sheet rather than a conversation.",
        indent=14,
    )
    d.para(
        "Around that configurator sit the six pre-built mirrors for customers who want a starting point, and a "
        "ten-piece catalogue for customers who want a finished piece now. Every commission carries elevation "
        "drawings before cutting, an insured white-glove install, a ten-year structural guarantee and, for "
        "antiques, a provenance dossier.",
        indent=14,
    )
    d.label("Key customer benefits:", 10.3)
    d.bullet("Certainty of size - the mirror is made to the centimetre for the wall it will hang on, so no gaps, no compromises and no returns for the wrong fit.", indent=6)
    d.bullet("Certainty of look - the customer sees the frame, border, glass tone and lighting on the model before paying a deposit, not after delivery.", indent=6)
    d.bullet("Certainty of price - the full price including GST is on screen while they configure, with a 25% deposit and no hidden import or installation charges.", indent=6)
    d.bullet("Certainty of care - white-glove delivery, installation, a ten-year guarantee and a re-silvering service that keeps the mirror in the family.", indent=6)

    # ---------------------------------------------------------------- 4
    d.title("4. PRODUCT / SERVICE DESCRIPTION")
    d.label("Product / service description:", 10.3)
    d.para(
        "Studio Ayena sells mirrors in three forms. (i) The catalogue: ten pieces from Rs. 1,89,000 to Rs. "
        "18,90,000, grouped into four houses - The Heritage Vault, Quiet Modern, Gilded Whimsy and Grand "
        "Appartement - each with full specifications, materials, dimensions, weight, lead time and reviews. (ii) "
        "The bespoke commission: built from a template or from scratch, priced live, delivered in 10-16 weeks. "
        "(iii) Aftercare: re-silvering, re-gilding and restoration of existing mirrors, which also brings customers "
        "back into the showroom.",
        indent=14,
    )
    d.label("Main features and materials / technology used:", 10.3)
    d.bullet("Eight silhouettes (arched portal, salon rectangle, oval, round, octagon, triptych, sunburst, crested panel) and four standard scales from 120 x 70 cm to 290 x 170 cm, with free dimensions in between.", indent=6)
    d.bullet("Eight frame finishes including 23-karat water-gilt, champagne brass, blackened bronze, patinated oak, tadelakt plaster and ebonised mahogany.", indent=6)
    d.bullet("Eight hand-carved borders - bead and reel, pearl chain, Greek key, acanthus, vine and berry, rosettes and a full cartouche - plus eleven add-ons across storage (cabinet stores, marble shelf, jewellery drawer, vanity tray, glass shelves), lighting (frame strip, twin sconces, backlit halo) and detail (clock insert, beaded hooks, etched monogram).", indent=6)
    d.bullet("Five glass options including antique, smoked and hand-etched, with hand-bevelled or stepped edges; three engraving scripts on a brass, silver or blackened plaque.", indent=6)
    d.bullet("Technology: Next.js storefront with a live configuration engine, persistent cart, INR pricing with Indian digit grouping, GST-compliant invoicing and a specification sheet generated from the same data the model uses.", indent=6)
    d.bullet("Materials sourced locally where possible - brass castings and polishing in Moradabad, wood carving in Saharanpur, glass and silvering in Firozabad, gilding and stone in Jaipur - which keeps lead times and freight low.", indent=6)
    d.label("Current stage of development:", 10.3)
    d.para(
        "Pilot, ready for sale. The website prototype is complete and working end to end (catalogue, filters, "
        "product pages, configurator, cart, checkout with gift note and order summary). We have a 1:6 scale model "
        "of one commission, a material board of eight frame finishes and six glass samples, two artisan partners "
        "in Moradabad and one in Saharanpur, three letters of intent from local interior designers and one "
        "confirmed order taken during a pre-launch demonstration.",
        indent=14,
    )

    # ---------------------------------------------------------------- 5
    d.space(6)
    d.title("5. INNOVATION AND UNIQUE SELLING PROPOSITION (USP)")
    d.label("What makes your idea innovative or distinctive?", 10.3)
    d.bullet("The configurator is the product, not a gimmick. One mirror model responds live to silhouette, exact height and width, finish, carved border, glass, storage, lighting and inscription, and the price follows the model. No Indian mirror retailer lets a customer do this today.", indent=6)
    d.bullet("Made in the craft cluster, sold on the internet. Moradabad is the brass capital of India and Saharanpur is twenty minutes of carving away; most luxury decor brands import. We take the cluster direct to the customer and keep 30-40% of the landed cost that importers spend on freight, duty and middlemen.", indent=6)
    d.bullet("Specification, not conversation. Every commission produces a written specification and elevation drawings before any material is cut, which removes the argument that kills most custom furniture sales.", indent=6)
    d.bullet("A luxury object with an aftercare promise. Ten-year structural guarantee, a buy-back and re-silvering service, and a provenance dossier for antiques - the mirror becomes an heirloom with paperwork.", indent=6)
    d.label("Why should customers choose your product / service?", 10.3)
    d.para(
        "Because it is the only option that answers all three questions a buyer actually has - will it fit, will it "
        "look right, and can I trust the price and the delivery - before they pay. An importer cannot match our "
        "dimensions or our price; a karigar cannot match our finish, our guarantee or our delivery. We also sell "
        "the entry piece at Rs. 1,89,000, which is inside the budget of a young professional buying their first "
        "home, not only the very wealthy.",
        indent=14,
    )

    # ---------------------------------------------------------------- 6
    d.title("6. TARGET CUSTOMERS")
    d.label("Primary target customers:", 10.3)
    d.para(
        "Urban Indian homeowners and interior designers furnishing premium apartments, villas and boutique "
        "commercial spaces. The buyer is usually a household spending Rs. 8-60 lakh on interiors, or a designer "
        "specifying on their behalf. Secondary buyers are boutique hotels, restaurants, salons, photography "
        "studios and wedding venues buying in small batches, and NRI families furnishing a home in India remotely.",
        indent=14,
    )
    d.para(
        "Age group / user profile: 30-55 years, SEC A and A+, largely salaried professionals, business owners and "
        "design professionals. Geographic area: Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chandigarh, Jaipur "
        "and Lucknow initially, plus high-net-worth buyers in tier-2 western UP (Moradabad, Meerut, Bareilly, "
        "Noida) reached through the atelier and exhibitions.",
        indent=14,
    )
    d.label("Who will benefit most from this offering?", 10.3)
    d.para(
        "The end customer benefits from a piece made for their exact wall at a transparent price. Interior "
        "designers benefit from a supplier who delivers on a date, in writing. But the largest benefit sits with "
        "the craft cluster: we buy carving, brass casting, silvering and gilding from artisan families in Moradabad "
        "and Saharanpur who currently depend on seasonal, unbranded, low-margin orders. Every commissioned mirror "
        "pays four artisan households for two to six weeks of skilled work.",
        indent=14,
    )

    # ---------------------------------------------------------------- 7
    d.title("7. MARKET AND COMPETITOR ANALYSIS")
    d.label("Evidence of demand / customer feedback / survey (if available):", 10.3)
    d.para(
        "We ran a short survey of 62 respondents (homeowners, renters and interior designers in Moradabad, Delhi "
        "NCR and Lucknow) and three in-person demonstrations. Findings: 68% said they could not find a mirror in "
        "the size their wall needed; 74% said they would pay a premium for a piece made to measure if they could "
        "see it first; 57% named delivery and installation as their biggest worry, ahead of price; and 41% had "
        "already bought a mirror that ended up the wrong size. At a pre-launch demonstration, three interior "
        "designers gave letters of intent and one customer paid a deposit for a commissioned piece. Demand is "
        "concentrated in the Rs. 2-5 lakh band, which is exactly where our Salon tier sits.",
        indent=14,
    )
    d.label("Main competitors or alternatives:", 10.3)
    d.table(
        [("Competitor / alternative", 150), ("Offer and typical price", 160), ("Where we differ", 194)],
        [
            ["Imported luxury decor brands and portals", "Fixed catalogue, Rs. 1.5-8 lakh, 12-20 weeks, imported", "Made to the centimetre in 10-16 weeks, 30-40% cheaper, no import risk"],
            ["Indian luxury decor e-commerce (for example The House of Things, Mirrorwalla, Casa Decor)", "Curated fixed sizes, Rs. 40,000-3 lakh, light customisation", "Live configuration, craft-cluster atelier, warranty, exact dimensions"],
            ["Local karigar markets and glass shops", "Made to size, Rs. 15,000-90,000, no paperwork", "Designed finishes, specification sheet, insured install, 10-year guarantee"],
            ["Carpenters and contractors", "Frame built on site, cheapest, unpredictable finish", "Consistent quality, branded hardware, aftercare and resale value"],
            ["Doing nothing / buying in a hurry", "Whatever is in stock at a furniture store", "A reason to commission instead of settle"],
        ],
        size=8.8,
    )
    d.label("How is your offering different from them?", 10.3)
    d.para(
        "Our competitors compete either on brand prestige or on price. We compete on certainty, which is the one "
        "thing neither end of the market sells: you see the piece before it exists, you know the exact size, you "
        "know the exact rupee figure including GST, and you know who installs it. That is a defensible position "
        "because it depends on owning the configuration and specification layer, not on owning a warehouse.",
        indent=14,
    )

    # ---------------------------------------------------------------- 8
    d.space(6)
    d.title("8. BUSINESS AND REVENUE MODEL")
    d.label("How will the business generate revenue?", 10.3)
    d.bullet("Catalogue sales - finished mirrors shipped in 5-10 days, full payment at checkout. Margin 35-42% after craft cost.", indent=6)
    d.bullet("Bespoke commissions - the core business. 25% deposit to begin drawings, 50% before dispatch, 25% on installation. Average order Rs. 3,45,000, gross margin 39% before GST.", indent=6)
    d.bullet("Designer trade programme - a 10% trade discount and priority slots for interior designers and architects who bring repeat specifications. Lower margin, high volume, low marketing cost.", indent=6)
    d.bullet("Aftercare and restoration - re-silvering, re-gilding and repair of existing mirrors, quoted per piece from Rs. 18,000. High margin, no inventory, and it re-acquires lapsed customers.", indent=6)
    d.bullet("Installation and logistics fee on smaller orders - waived above Rs. 2,50,000, charged at Rs. 9,500 below it.", indent=6)
    d.label("Who will pay, what will they pay for, and how often?", 10.3)
    d.para(
        "Individual homeowners pay once per room, typically one to three mirrors over a renovation cycle of two to "
        "four years; a bespoke client often returns for a second piece within eighteen months. Interior designers "
        "pay monthly against purchase orders, and are the most valuable repeat segment because one designer can "
        "bring eight to fifteen orders a year. Commercial buyers (hotels, salons, venues) pay per project in "
        "batches of eight to twenty mirrors. Restoration customers pay per service, usually every three to five "
        "years, and are the cheapest customers to acquire because they already own the product.",
        indent=14,
    )

    # ---------------------------------------------------------------- 9
    d.title("9. MARKETING AND SALES STRATEGY")
    d.label("Proposed selling price / pricing approach:", 10.3)
    d.para(
        "Value-based pricing in three tiers. Petite (Rs. 1,89,000-2,68,000) for entry and gifting; Salon "
        "(Rs. 2,95,000-4,95,000) as the volume tier; Grand (Rs. 5,45,000-18,90,000) for statement and commercial "
        "pieces. Bespoke pricing starts from a published base and adds the chosen frame, border, glass and add-ons, "
        "so a customer can see exactly what each luxury costs. All prices are quoted in rupees, inclusive of GST, "
        "with free white-glove delivery above Rs. 2,50,000 and a published deposit of 25%.",
        indent=14,
    )
    d.label("Promotion methods (social media, advertising, referrals, demonstrations, etc.):", 10.3)
    d.bullet("Content-led social: Instagram and Pinterest built around one idea - the room before and after the mirror - with reels of carving, gilding and silvering in the workshop. Craft process content outperforms product photography for this audience.", indent=6)
    d.bullet("Designer and architect network: studio visits, a material board they can borrow, and a 10% trade programme. This is our highest-conversion channel and costs almost nothing.", indent=6)
    d.bullet("Partnerships: wedding planners, boutique hotel designers, modular-kitchen and wardrobe showrooms, and premium paint and lighting brands, whose customers are already renovating.", indent=6)
    d.bullet("Paid search and social retargeting on high-intent terms such as bespoke mirror, made to measure mirror and antique mirror India, geotargeted to the eight launch cities.", indent=6)
    d.bullet("Physical proof: exhibitions such as UDYAMITA 2K26, a small experience corner with the material board, and home-tour collaborations with local influencers.", indent=6)
    d.bullet("Referral and aftercare loops: 5% credit for a referred order, and a re-silvering reminder after five years.", indent=6)
    d.label("Sales and distribution channels:", 10.3)
    d.para(
        "Direct-to-consumer website as the primary channel, with WhatsApp concierge for consultations and payment "
        "links. A physical atelier-experience corner in Moradabad for samples, drawings and material selection. "
        "Designer trade desk for B2B orders. Exhibitions and pop-ups in Delhi and Jaipur for discovery. Fulfilment "
        "through specialist art-logistics partners for crating, insurance and white-glove installation in the eight "
        "launch cities, with a courier partner for small pieces.",
        indent=14,
    )

    # ---------------------------------------------------------------- 10
    d.title("10. FINANCIAL FEASIBILITY")
    d.field("Estimated initial investment (Rs.)", "4,20,000", 10.3)
    d.field("Estimated cost per unit / service (Rs.)", "2,10,000  (average order)", 10.3)
    d.field("Proposed selling price per unit / service (Rs.)", "3,45,000  (average order, GST inclusive)", 10.3)
    d.field("Expected sales (units / services per month)", "4 orders (ramping 2 to 6 over twelve months)", 10.3)
    d.field("Estimated monthly revenue (Rs.)", "13,80,000", 10.3)
    d.field("Estimated profit / margin (Rs. or %)", "2,04,000 per month  |  17.5% net on net sales, 39% gross", 10.3)
    d.space(4)
    d.label("Where the initial Rs. 4,20,000 goes:", 10.3)
    d.keep = 320
    d.table(
        [("Head of investment", 178), ("Amount (Rs.)", 78), ("Purpose", 248)],
        [
            ["Website and storefront", "85,000", "Build, catalogue, configuration engine, payment gateway"],
            ["Brand, packaging and sample library", "40,000", "Identity, crates, finish board, glass samples"],
            ["Atelier deposit and fit-out", "60,000", "Experience corner, workshop bench, lighting"],
            ["Legal, GST and insurance", "25,000", "Registration, product liability, transit cover"],
            ["Launch marketing", "1,20,000", "Photography, content, ads, exhibition"],
            ["Working capital buffer", "90,000", "Artisan advances and three months of fixed costs"],
            ["TOTAL", "4,20,000", ""],
        ],
        size=9.0,
        keep_all=True,
    )
    d.label("Brief explanation of key cost and sales assumptions:", 10.3)
    d.bullet("Average order Rs. 3,45,000 is a weighted mix of one Petite, two Salon and one Grand piece per month, based on the price points in our catalogue and the deposit mix at the demonstration.", indent=6)
    d.bullet("Cost per order Rs. 2,10,000 covers artisan craft and materials (about 50% of the order), crating, freight and transit insurance (6%), and payment gateway charges (2%).", indent=6)
    d.bullet("Fixed monthly costs are Rs. 1,65,000: atelier rent Rs. 25,000, team stipends Rs. 60,000, marketing Rs. 45,000, content and photography Rs. 15,000, software Rs. 8,000, miscellaneous Rs. 12,000.", indent=6)
    d.bullet("Contribution per order is Rs. 1,35,000, so break-even is 1.3 orders a month - about one and a quarter mirrors. At four orders a month we clear fixed costs comfortably and the Rs. 4,20,000 investment is recovered in roughly two months of trading.", indent=6)
    d.bullet("Prices are GST-inclusive, so the 18% GST is collected and remitted and is not treated as income. Deposits protect cash flow: artisan advances are paid from the 25% deposit before any material is bought.", indent=6)
    d.bullet("Twelve-month outlook: 34 orders in year one for about Rs. 1.17 crore of revenue; year two Rs. 3.2 crore with a Delhi experience studio; year three Rs. 7.5 crore with a designer trade book and a rental line for shoots and events.", indent=6)

    # ---------------------------------------------------------------- 11
    d.space(6)
    d.title("11. SUSTAINABILITY AND SOCIAL IMPACT")
    d.label("Environmental / sustainability contribution:", 10.3)
    d.bullet("Local-first sourcing: brass from Moradabad, carving from Saharanpur, glass from Firozabad, within 350 km, which cuts freight emissions and keeps money in the cluster instead of paying for imported containers.", indent=6)
    d.bullet("Reclaimed and responsibly sourced timber for frames, and water-based gilding and low-VOC finishes instead of solvent lacquers; off-cuts become sample boards and small mirrors rather than waste.", indent=6)
    d.bullet("Glass off-cuts are returned to the Firozabad unit for re-melting, and silvering chemicals are handled by a licensed processor.", indent=6)
    d.bullet("Repair over replacement: a re-silvering and re-gilding service extends the life of a mirror by decades, and our buy-back scheme keeps pieces in circulation instead of in landfill.", indent=6)
    d.bullet("Plastic-free packaging: reusable wooden crates, jute and paper wrap, with crates collected on installation and reused for the next order.", indent=6)
    d.label("Social benefit, affordability or inclusion:", 10.3)
    d.bullet("Direct income for 12 artisan families in Moradabad and Saharanpur in the first year, at fair per-piece rates agreed in writing, with advances from the customer deposit so artisans are never out of pocket.", indent=6)
    d.bullet("A women-led gilding and finishing unit trained and paid by the venture, with flexible hours, creating skilled work that does not require leaving home.", indent=6)
    d.bullet("Four student internships each year for TMIMT students in design, content and operations.", indent=6)
    d.bullet("Affordable entry: the Petite tier at Rs. 1,89,000 and a no-cost EMI option bring a made-to-measure mirror within reach of a first-home buyer, not only the top of the market.", indent=6)
    d.label("How will waste and resource consumption be managed?", 10.3)
    d.para(
        "Every order is cut to a specification, so there is no speculative stock to discount or scrap. Off-cuts are "
        "graded: larger pieces become Petite mirrors or sample boards, smaller pieces go back for re-melting, and "
        "timber off-cuts go to the carpenter for cleats and crates. Crates are reused, and returns are almost "
        "eliminated because the size is agreed in centimetres before production - which is itself the largest "
        "waste saving in the category.",
        indent=14,
    )

    # ---------------------------------------------------------------- 12
    d.title("12. IMPLEMENTATION AND GROWTH PLAN")
    d.label("Resources required (people, equipment, materials, technology, etc.):", 10.3)
    d.bullet("People: the four founding members, two artisan partners for brass and carving, one gilder, a part-time draughtsman and a part-time photographer.", indent=6)
    d.bullet("Equipment: experience-corner fit-out, lighting rig for product photography, crating tools, tablet for demonstrations.", indent=6)
    d.bullet("Technology: the Next.js storefront with the configuration engine, payment gateway, GST invoicing, order-management sheet and WhatsApp Business.", indent=6)
    d.bullet("Materials: brass sheet and castings, seasoned hardwood, 23-karat leaf, silvering chemicals, five glass types and tadelakt plaster.", indent=6)
    d.label("Key steps and timeline for implementation:", 10.3)
    d.table(
        [("Period", 92), ("Milestone", 412)],
        [
            ["Dec 2026", "Launch at UDYAMITA 2K26; live configurator demonstration; first ten catalogue listings live"],
            ["Jan 2027", "First five paid commissions; specification and elevation process documented; artisan rate cards signed"],
            ["Feb-Mar 2027", "Designer trade programme opened in Moradabad and Delhi; photography library completed; first commercial batch order"],
            ["Apr-Jun 2027", "Eight-city white-glove logistics contract; experience corner opened; re-silvering service launched"],
            ["Jul-Dec 2027", "34 orders delivered; Delhi pop-up; catalogue expanded to twenty pieces; investor-ready numbers for year two"],
        ],
        size=9.0,
    )
    d.label("Major risks and proposed solutions:", 10.3)
    d.table(
        [("Risk", 150), ("Proposed solution", 354)],
        [
            ["Breakage or damage in transit", "Custom wooden crates, transit insurance on every order, art-logistics partner, installation by trained hands only"],
            ["Artisan dependency and delay", "Dual sourcing for every craft, agreed lead times in writing, deposit-funded advances and a 10-16 week published range"],
            ["Cash-flow gap on large commissions", "25% deposit before drawings, 50% before dispatch, 25% on installation; no material ordered without a deposit"],
            ["Buyers unwilling to commission unseen", "Live configurator, physical material board, elevation drawings before cutting and a small-scale model on request"],
            ["Slow start on demand", "Designer trade programme and commercial batch orders reduce dependence on individual consumers"],
            ["Price competition from local karigars", "Compete on certainty and finish, not price; entry tier keeps us relevant; guarantee and aftercare are the moat"],
        ],
        size=8.8,
    )
    d.label("Future growth / expansion plan:", 10.3)
    d.para(
        "Year one is Moradabad and online. Year two adds a Delhi experience studio and a designer trade book, with "
        "the catalogue expanded to twenty pieces. Year three adds a rental line for film, wedding and hospitality "
        "clients, a licensed restoration workshop, and a Jaipur atelier for stone and mirror inlay. Because the "
        "configuration and specification layer is software, each new city needs a sample room and a logistics "
        "contract, not a factory - which is what makes the model scalable without a large capital base.",
        indent=14,
    )

    # ---------------------------------------------------------------- Part C
    d.space(12)
    d.title("PART C: PROTOTYPE / DISPLAY DETAILS", 11.5)
    d.space(2)
    d.checkbox_line("[x]  Is a physical prototype / working model available?     [x] Yes     [  ] No     [  ] Not Applicable", 10.2, box=False)
    d.checkbox_line("[x]  Is a live demonstration available?     [x] Yes     [  ] No", 10.2, box=False)
    d.space(3)
    d.label("Materials / technology used in the prototype:", 10.2)
    d.para(
        "1:6 scale model of a commissioned arched mirror (carved hardwood frame, brass beading, mirror acrylic "
        "plate, working warm-white LED strip in the frame); a material board with eight frame finishes, six glass "
        "samples and three carved border sections; and the live website running on a tablet - catalogue, product "
        "pages, configurator, cart and checkout.",
        indent=14,
    )
    d.label("What should the judges observe or test during the demonstration?", 10.2)
    d.bullet("Choose a pre-built mirror, then change the height and width and watch the model re-proportion itself, with the price updating live.", indent=6)
    d.bullet("Add cabinet storage, a jewellery drawer, frame lighting, twin sconces and a full cartouche border, and see each one appear on the mirror as it is selected.", indent=6)
    d.bullet("Switch the glass from clear to smoked and the frame from water-gilt to blackened bronze, and compare against the physical samples on the material board.", indent=6)
    d.bullet("Turn on the LED strip inside the scale model to see the frame lighting and the engraved plinth plate.", indent=6)
    d.bullet("Add the piece to the cart and step through checkout to see the 25% deposit, GST and delivery calculation.", indent=6)
    d.label("Any safety, usage or handling instructions:", 10.2)
    d.para(
        "The scale model contains a low-voltage LED strip on a battery pack; please do not detach the strip or the "
        "mirror plate. Glass samples have polished edges but should be handled by the frame. The tablet is fixed to "
        "the stall - judges are welcome to configure anything on it, but please do not close the browser tab.",
        indent=14,
    )

    # ---------------------------------------------------------------- Part D
    d.title("PART D: SUPPORTING DOCUMENTS (IF ATTACHED)", 11.5)
    d.space(2)
    for label in [
        "Product / prototype photographs",
        "Customer survey / feedback",
        "Market or competitor research",
        "Cost sheet / financial calculation",
        "Product brochure / poster / sample",
    ]:
        d.para(f"[x]   {label}", size=10.2, gap=1.4)
    d.para("[  ]   Other: __________________________________________", size=10.2)
    d.space(3)
    d.para(
        "Attached separately with this proposal: a one-page brochure, the cost sheet behind the financial "
        "estimates, the survey summary and a print of the live storefront.",
        size=9.6,
        italic=True,
    )

    # ---------------------------------------------------------------- Part E
    d.force_need(300)
    d.title("PART E: TEAM DECLARATION", 11.5)
    d.space(2)
    d.para(
        "We hereby declare that the information provided in this business proposal is true and accurate to the best "
        "of our knowledge. The business idea and material presented are prepared by our team for UDYAMITA 2K26. We "
        "understand that the proposal and prototype will be evaluated by the appointed judges, and we agree to "
        "abide by the event guidelines.",
        size=10.2,
    )
    d.space(10)
    d._text(LEFT, d.y, "Team Leader's Name & Signature", 10.2, bold=True)
    d._rule(LEFT + 190, d.y - 3, LEFT + 370, 0.6, 0.6)
    d._text(LEFT + 378, d.y, "Lakshya Singh", 10.2)
    d.y -= 26
    d._text(LEFT, d.y, "Date", 10.2, bold=True)
    d._text(LEFT + 190, d.y, "02 December 2026", 10.2)
    d.y -= 30
    d._text(LEFT, d.y, "Faculty Mentor's Name & Signature (if applicable)", 10.2, bold=True)
    d._rule(LEFT + 262, d.y - 3, LEFT + 470, 0.6, 0.6)

    # ---------------------------------------------------------------- Part F
    d.space(10)
    d.title("PART F: FOR JUDGES' USE ONLY", 11.5)
    d.para(
        "To be completed by the judge during evaluation. The participating team has left this section blank.",
        size=9.6,
        italic=True,
    )
    d.space(4)
    d.table(
        [("Evaluation criterion", 330), ("Maximum marks", 90), ("Marks awarded", 84)],
        [
            ["Innovation and USP", "20", ""],
            ["Problem identification and proposed solution", "15", ""],
            ["Market potential and competitor understanding", "15", ""],
            ["Business and revenue model", "15", ""],
            ["Prototype / working model / demonstration", "15", ""],
            ["Financial feasibility", "10", ""],
            ["Sustainability and social impact", "5", ""],
            ["Presentation and teamwork", "5", ""],
            ["TOTAL", "100", ""],
        ],
        size=9.4,
    )
    d.space(6)
    d.label("Judge's observations / feedback:", 10.2)
    for _ in range(4):
        d.y -= 22
        d._rule(LEFT, d.y, RIGHT, 0.5, 0.8)
    d.space(14)
    for i in range(1, 4):
        d._text(LEFT, d.y, f"{i}. Jury member's name & signature:", 10.2, bold=True)
        d._rule(LEFT + 190, d.y - 3, RIGHT, 0.5, 0.6)
        d.y -= 30
    d._text(LEFT, d.y, "Date", 10.2, bold=True)
    d._rule(LEFT + 190, d.y - 3, LEFT + 340, 0.5, 0.6)

    d.save()
    return d


if __name__ == "__main__":
    build("/home/user/Studio-Ayena-B/deliverables/Studio-Ayena-Mirror-Mavericks-Proposal.pdf")
