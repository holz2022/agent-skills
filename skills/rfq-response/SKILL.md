---
name: rfq-response
description: "Draft professional B2B supplier reply emails for RFQ (Request for Quotation) in commercial equipment sales. Use when the user receives a client inquiry and needs to draft a quotation response, analyze a spec sheet, or prepare a formal pricing reply."
---

# RFQ Response — Supplier Email Drafting

Draft professional reply emails when the user (a supplier/vendor) receives an RFQ from a buyer/client for commercial equipment.

## Workflow

1. **Analyze the client's inquiry** — read email + attachments (PDF/spec sheets). Identify: what they want, quantities, certifications, shipping terms, timeline.
2. **Identify gaps** — what info is missing before quoting? Quantities? Existing vs new? Shipping terms? Payment preferences? Certifications?
3. **Draft the reply** — structured, numbered questions, no premature pricing.
4. **Output format** — always provide both English and Chinese versions when user requests.

## Email Structure (6-Point Framework)

A supplier RFQ reply should follow this structure:

1. **Quantities** — list every line item from the spec sheet, confirm quantities with a table
2. **Existing vs New** — flag any items marked as existing/owned; ask if replacement or reference-only
3. **Technical clarifications** — remote vs self-contained refrigeration, piping, power requirements
4. **Certifications** — NSF, UL, ETL, ADA — confirm what the client needs
5. **Project timeline** — target installation date for lead time planning
6. **Shipping terms** — state FOB or ask for delivery address

Then end with a list of what the formal quotation will include.

## Key Conventions

- **Do NOT quote prices in the first reply** — gather info first, then provide formal quotation
- **FOB is the user's preferred shipping term** — state it as standard, offer door delivery as optional add-on
- **Always ask about "EXISTING" items** — client may be replacing, adding, or just referencing
- **Remote refrigeration is a major cost variable** — always confirm if condensing units are included
- **Certifications matter for compliance** — flag missing certifications proactively (shows expertise)

## Formatting

- Use numbered sections with bold titles
- Use a text-based table for line items (no markdown tables — email clients break them)
- Use `━━━` separators between sections for visual clarity
- Keep paragraphs short and scannable
- End with signature block (name, title, company, contact)

## Quotation Equipment-List QA Checklist

When the user attaches an Excel quotation file and asks whether the **设备清单和数量是否合适**, run this checklist before replying. This emerged from evaluating a food-processing turnkey bid with dual product lines (aseptic sauce + non-aseptic oil).

### 1. Read the Excel correctly on Windows

Use `xlrd` for `.xls` files, `openpyxl` for `.xlsx`. Reading errors are not fatal — note them and use the next engine. For binary `.doc`/WPS files, use `olefile + UTF-16LE character-level scan` (see `quotation-booklet` skill for the recipe).

**Common `.xls` pitfalls:**
- Column misalignment: merged cells and formulas like `=DISPIMG(...)` can shift data across columns — always read row by row and log the raw column count before interpreting
- Quantity cells may contain `—` (dash) instead of a number — flag as incomplete
- Subtotal rows may appear inside data sections — distinguish by pattern (e.g., "合计" text)

### 2. Enumerate all product families and map them to lines

List every product family in the quotation (e.g. Cheese Sauce, Mayonnaise, Soybean Oil). Then ask: **does each family need its own dedicated equipment line, or can it share?**

Key decision factors:
- **Aseptic requirement** — aseptic filler + pre-sterilizer = dedicated line
- **Sanitary grade** — 3-A / USDA-FSIS vs standard industrial
- **Product viscosity / particle content** — smooth sauce vs chunky salsa needs different valves
- **Filling range** — 16oz–1gal vs 0.5L–17.3L means different filler heads, different cappers, different carton sizes
- **Cross-contamination policy** — if the customer demands "zero cross-contamination," that forces physical separation regardless of technical overlap

### 3. For each product line, count every downstream block

Do not accept partial coverage as complete. For each line, ask whether all of these are present and correctly counted:
- **Pre-mix / batch tanks**
- **Homogenizer / high-shear mixer** (with confirmed particle-size spec, e.g. ≤3µm)
- **Heating / sterilization** (HTST / UHT for aseptic; heat-exchange or ambient for non-aseptic)
- **Filler** (type: aseptic piston / rotary / net-weight / gravity; heads count vs throughput)
- **Capper / closure**
- **Conveyors and accumulation**
- **Case packer / carton sealer**
- **Palletizer**
- **CIP system** (count = number of independent hygiene zones; see §5)

**Common missing items in first-pass quotations:**
- Thermal sterilization equipment for aseptic lines
- Aseptic filler itself (often omitted because it's a major cost item)
- Product-contact material declarations (see §7)
- Intermediate transfer pumps between process vessels

### 4. Spot quantity anomalies

Flag these patterns explicitly in the reply:
- Same equipment model appears twice with two price blocks (JPS-650 vs JPR-700) — ask whether it is an either/or option or both required
- Cell says `—` (dash) for quantity — incomplete line
- Total line missing or mismatched against line items
- Per-unit price that is far outside market range for the equipment class (e.g. CNY 15,000 for an industrial case sealer handling 17L jugs is unusually low — may indicate light-duty spec)
- Column headers shifted due to merged cells — verify each column's semantic meaning before summing

### 5. CIP count rule

**Default: one CIP system per independent hygiene zone.**

Factors that force a separate CIP:
- Different product residue chemistry (protein/fat/starch vs straight oil)
- Different temperature / caustic-acid cycles required
- Aseptic filler vs non-aseptic filler validation requirements
- Customer policy of zero cross-contamination

A single shared CIP with selector valves is technically possible but adds validation complexity and cross-contamination risk; flag this explicitly if proposing it.

### 6. FDA / Food-Contact Compliance (US Market)

For equipment sold into the US food industry, the FDA pathway distinction is critical and often misunderstood by both suppliers and buyers.

**Key rules to state in the quotation:**
- **Equipment itself** — imported as capital goods under standard CBP/HTS procedures; does NOT go through FDA food-product import screening (Prior Notice, FDA port review)
- **Product-contact materials** — MUST comply with FDA 21 CFR Parts 174–178 (food-contact substances)
- **What this means in practice for the spec sheet:**
  - All product-contact surfaces: SUS304 or SUS316 stainless steel
  - Gaskets/seals/elastomers: FDA-listed silicone, EPDM, or PTFE grades
  - Lubricants at product-contact points: H1-rated, NSF-registered food-grade lubricants
  - Provide Material Test Certificate (MTC) and food-contact compliance statement with shipment
- **Do NOT claim FDA "approval" or "registration" for the equipment** — that pathway applies to food products, not processing machinery

### 7. Output format for equipment QA

Return a structured verdict, not a free-form paragraph:
- **Quantity verdict** — correct / under-counted / over-counted / unclear
- **Coverage verdict** — % of required line equipment present; list missing blocks
- **Top issues table** — Priority / Issue / Impact
- **Recommended additions** — equipment that should be added to make the quotation complete
- **Compliance notes** — material declarations, certifications, FDA pathway clarifications

## Business Quotation Document Generation

When the user asks for a formatted quotation document from an equipment list, generate a single-sheet Excel workbook with this structure:

1. Title block — project name, client, timeline
2. Equipment sections — numbered, grouped by production line (e.g., Cheese Sauce Line / Soybean Oil Filling Line)
3. Columns — 序号 | 设备名称 | 规格型号 | 数量 | 单位 | 单价(万元) | 备注
4. Subtotals per section with `is_subtotal` styling (grey fill)
5. Grand total with `is_total` styling (dark blue fill, white bold text)
6. Commercial terms block — currency, shipping, payment, warranty
7. Critical notes block — missing equipment, confirmations needed

**Style rules:**
- Use 微软雅黑 for Chinese text, Arial for numbers
- Header row: dark blue fill (#1F4E79), white bold text
- Section headers: light blue fill (#D6E4F0), bold
- Thin borders on all cells
- Wrap text for long spec descriptions
- Number format `#,##0.00` for price columns

**Naming convention:** Use the user's preferred product-line names throughout (e.g., "奶酪酱生产线" not "酱料线", "大豆油罐装线" not "油脂线"). Apply consistently to section headers, subtotals, equipment names, packaging items, CIP items, and critical notes.

**If the source `.xls` has column misalignment:** rebuild as `.xlsx` with corrected columns; do not blindly copy shifted data.

## Output
- Save files to `Desktop\\` as `.md` files for email drafts, `.xlsx` for quotation documents
- Naming: `{ClientName}_Reply_EN.md` and `{ClientName}_Reply_CN.md` for emails; `{ClientName}_Quotation.xlsx` for Excel
- Use placeholder `[占位符]` for user's personal info not yet provided

## Reference Files

- `references/us_food_equipment_compliance.md` — FDA vs CBP pathway for US food equipment imports, material compliance requirements (21 CFR 174-178), and customer-facing compliance language
