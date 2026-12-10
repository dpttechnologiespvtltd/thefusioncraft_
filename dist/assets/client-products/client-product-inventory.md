# Fusion Craft - Client Product Inventory & Inspection Report

> **Analysis Completed:** November 30, 2026  
> **Source Directories:** `assets/client-products/source/batch-1/`, `batch-2/`, `batch-3/`  
> **Status:** Analysis Complete — Awaiting Client Approval Before Site Integration  

---

## Executive Summary

A rigorous visual and optical character recognition (OCR) audit was conducted across all three batches of source imagery provided by the Fusion Craft client. The objective was to visually inspect all 148 provided files, pair individual product photographs with corresponding specification sheets, extract verified dimensions, materials, and product descriptions, identify gaps or anomalies, and structure a clean taxonomy for e-commerce integration.

Every single file in the source repository has been accounted for mathematically and visually. No source files were renamed, deleted, or altered.

## 1. Inventory Statistics & Complete Accounting

### High-Level Summary

| Metric | Count | Notes |
| :--- | :--- | :--- |
| **Total Source Files Inspected** | **148** | 100% verified across disk in Batch 1 (92), Batch 2 (29), Batch 3 (27) |
| **Total Unique Catalog Entries** | **88** | 86 distinct core designs + 2 distinct color variants |
| **Successfully Matched Image Pairs** | **59** | Standalone photograph + Product Information Sheet (58 intra-batch + 1 cross-batch) |
| **Color Variants (Shared Sheet)** | **2** | Standalone photos sharing an info sheet with a sibling colorway (Silver variants) |
| **Info Sheets Missing Standalone Photo** | **2** | Complete product specs available, standalone product photo missing |
| **Photographs Missing Info Sheet** | **25** | Standalone product photo available (with overlaid dims), detailed spec sheet missing |
| **Identical Binary Duplicates** | **1** | Exact MD5 byte-for-byte duplicate image detected in Batch 1 |

### Mathematical Image Accounting

To ensure zero discrepancy, every image in the 148-file pool is reconciled below:

$$\begin{aligned}
\text{Matched Pairs (59 pairs} \times 2\text{)} &= 118 \text{ images} \\
\text{Color Variants (Standalone Photos)} &= 2 \text{ images} \\
\text{Info Sheets without Standalone Photo} &= 2 \text{ images} \\
\text{Photos without Specification Sheet} &= 25 \text{ images} \\
\text{Exact Binary Duplicate} &= 1 \text{ image} \\
\hline
\mathbf{\text{Total Source Images Reconciled}} &= \mathbf{148 \text{ images}}
\end{aligned}$$

### Source Batch Distribution

| Batch Folder | Total Files | Product Photos | Info Sheets | Pairs Formed | Single Photos | Single Sheets | Duplicates |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `batch-1` | **92** | 55 | 37 | 34 | 20 | 2 | 1 |
| `batch-2` | **29** | 17 | 12 | 11* | 4 | 0 | 0 |
| `batch-3` | **27** | 14 | 13 | 13 | 1 | 0 | 0 |
| **Total** | **148** | **86** | **62** | **59** | **25** | **2** | **1** |

\* *Note: Batch 2 includes 1 cross-batch match where the product photo is in Batch 2 and its matching specification sheet was located in Batch 1.*

## 2. Category Breakdown & Taxonomy

The 88 catalog items have been organized into 6 balanced, intuitive e-commerce categories tailored for Fusion Craft's artisan home decor positioning:

| Category | Total Products | Matched Pairs | Photo Only | Sheet Only | Variants | Representative Subcategories |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Showpieces & Sculptures** | **29** | 17 | 11 | 1 | 0 | Modern Abstract Art, Animal & Nature Figurines, Spiritual & Divine Statues (+1 more) |
| **Functional Decor & Organizers** | **18** | 11 | 5 | 0 | 2 | Wall Key Holders, Desk Caddies & Pen Stands, Trays & Decorative Bowls (+2 more) |
| **Furniture & Seating** | **18** | 10 | 7 | 1 | 0 | Mudda Chairs, Mudda Tables, Seating Sets (+2 more) |
| **Clocks & Timepieces** | **14** | 13 | 1 | 0 | 0 | Vintage Table Clocks, Brass & Wooden Wall Clocks, Marble Stone Clocks |
| **Lighting & Lamps** | **8** | 8 | 0 | 0 | 0 | Ambient & Specialty Lighting, Bamboo Pendants & Hanging Lamps, Woven Table Lamps (+1 more) |
| **Wall Decor & Art** | **1** | 0 | 1 | 0 | 0 | Wall Panels & Hangings |

## 3. Master Product Inventory Table

This master table matches every unique product to its primary photograph and corresponding description sheet as required.

| Product ID | Product Name | Category | Primary Image | Description Image | Matching Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FC-CL-001 | Abstract Face Sculpture Set (Set of 3) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.50 PM (1).jpeg` | Matched Pair |
| FC-CL-002 | Antique Metal Turtle Showpiece | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.20 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.51 PM (2).jpeg` | Matched Pair |
| FC-CL-003 | Divine Musician Goddess Set (Set of 2) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.51 PM.jpeg` | Matched Pair |
| FC-CL-004 | Bubble Fish Tower Lamp | Lighting & Lamps | `batch-1/WhatsApp Image 2026-11-27 at 12.45.20 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.53 PM (1).jpeg` | Matched Pair |
| FC-CL-005 | Crystal Stone Money Tree with Lord Ganesha | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.26 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.54 PM (1).jpeg` | Matched Pair |
| FC-CL-006 | Abstract Thinking Men Sculpture Set (Set of 3) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.11 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.55 PM (2).jpeg` | Matched Pair |
| FC-CL-007 | Handcrafted Metal Bird Key Holder | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.19 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.56 PM.jpeg` | Matched Pair |
| FC-CL-008 | Handcrafted Metal Krishna Flute Figurine | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.58 PM (1).jpeg` | Matched Pair |
| FC-CL-009 | Handcrafted Metal Train Pen Stand | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.58 PM (2).jpeg` | Matched Pair |
| FC-CL-010 | Handcrafted Metal Motorcycle Pen Stand | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.14 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.02 PM (1).jpeg` | Matched Pair |
| FC-CL-011 | Handcrafted Metal Art Figurine (Acrobat on Unicycle) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.25 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.02 PM.jpeg` | Matched Pair |
| FC-CL-012 | Handcrafted Metal Cycle Pen Stand (Tricycle Rickshaw) | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.03 PM (2).jpeg` | Matched Pair |
| FC-CL-013 | Handcrafted Metal Musician Figurine (Sitting with Flute) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.25 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.04 PM (1).jpeg` | Matched Pair |
| FC-CL-014 | Handwoven Bamboo Hanging Lamp | Lighting & Lamps | `batch-1/WhatsApp Image 2026-11-27 at 12.45.22 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.04 PM (3).jpeg` | Matched Pair |
| FC-CL-015 | Handcrafted Metal Peacock Key Holder (5 Hooks) | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.09 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.05 PM (1).jpeg` | Matched Pair |
| FC-CL-016 | Bamboo Woven Table Lamp | Lighting & Lamps | `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.05 PM.jpeg` | Matched Pair |
| FC-CL-017 | Handwoven Bamboo Hanging Lamp Shade (Wide Drum) | Lighting & Lamps | `batch-1/WhatsApp Image 2026-11-27 at 12.45.25 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.06 PM (1).jpeg` | Matched Pair |
| FC-CL-018 | Handwoven Bamboo Mudda Chair (Standard) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.20 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.07 PM (1).jpeg` | Matched Pair |
| FC-CL-019 | Handwoven Bamboo Mudda Chair (Medium - Yellow & Blue) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.07 PM (2).jpeg` | Matched Pair |
| FC-CL-020 | Handwoven Bamboo Lamp (Table / Pendant - Green & Natural) | Lighting & Lamps | `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.07 PM.jpeg` | Matched Pair |
| FC-CL-021 | Handwoven Bamboo Mudda Table (Medium) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM (1).jpeg` | Matched Pair |
| FC-CL-022 | Handwoven Cane Table Lamp / Vase Stand | Lighting & Lamps | `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM (2).jpeg` | Matched Pair |
| FC-CL-023 | Handwoven Bamboo Mudda Table (Large) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.07 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM.jpeg` | Matched Pair |
| FC-CL-024 | Handwoven Cane Chair & Stool Set (3 Pcs) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.09 PM (1).jpeg` | Matched Pair |
| FC-CL-025 | Handwoven Bamboo Mudda Stool (Black & Natural) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.23 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.09 PM.jpeg` | Matched Pair |
| FC-CL-026 | Handwoven Cane Storage Rack (4-Tier) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.06 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.10 PM.jpeg` | Matched Pair |
| FC-CL-027 | Royal Horse Showpiece (Black & Antique Gold) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.23 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.11 PM (1).jpeg` | Matched Pair |
| FC-CL-028 | Handwoven Cane Stool (Square) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.09 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.11 PM (2).jpeg` | Matched Pair |
| FC-CL-029 | Handwoven Cane Stool (Round) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.06 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.11 PM.jpeg` | Matched Pair |
| FC-CL-030 | Krishna Musician Divine Couple Showpiece (Set of 2) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.12 PM (1).jpeg` | Matched Pair |
| FC-CL-031 | Lucky Lady Elephant Showpiece | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.13 PM (1).jpeg` | Matched Pair |
| FC-CL-032 | Royal Decorative Horse Showpiece (Maroon & Antique Gold) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.23 PM (1).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.13 PM.jpeg` | Matched Pair |
| FC-CL-033 | 7 Running Horses Showpiece | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.14 PM (2).jpeg` | Matched Pair |
| FC-CL-034 | Handwoven Bamboo Mudda Chair (High Back / Ullucut) | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM.jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.14 PM.jpeg` | Matched Pair |
| FC-CL-035 | Decorative All India Money Bank (Owl Motifs) | Showpieces & Sculptures | `batch-2/WhatsApp Image 2026-11-27 at 12.44.55 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.50 PM.jpeg` | Matched Pair |
| FC-CL-036 | Ganesh Ji on Om / Anchor Base Showpiece | Showpieces & Sculptures | `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.48.54 PM (2).jpeg` | Matched Pair (Cross-Batch) |
| FC-CL-037 | Elephant Design Decorative Glass Bowl (Large) | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.51 PM (1).jpeg` | Matched Pair |
| FC-CL-038 | Elephant Design Decorative Metal Bowl | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.54 PM.jpeg` | Matched Pair |
| FC-CL-039 | Swan Pair Decorative Bowl Set | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (3).jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM (1).jpeg` | Matched Pair |
| FC-CL-040 | Elegant Swan Serving Tray | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM (1).jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM.jpeg` | Matched Pair |
| FC-CL-041 | Decorative Flamingo Pair Showpiece | Showpieces & Sculptures | `batch-2/WhatsApp Image 2026-11-27 at 12.44.57 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.57 PM.jpeg` | Matched Pair |
| FC-CL-042 | Tortoise Design Decorative Plate (Vastu Kachhua Thali) | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM (1).jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.58 PM.jpeg` | Matched Pair |
| FC-CL-043 | Decorative Ceramic Body Lantern Lamp (Small - 7") | Lighting & Lamps | `batch-2/WhatsApp Image 2026-11-27 at 12.45.00 PM (1).jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.49.03 PM (1).jpeg` | Matched Pair |
| FC-CL-044 | Decorative Ceramic Body Lantern Lamp (Large - 13") | Lighting & Lamps | `batch-2/WhatsApp Image 2026-11-27 at 12.45.01 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.49.03 PM.jpeg` | Matched Pair |
| FC-CL-045 | Peacock Leaf Decorative Tray | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.45.00 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.49.10 PM (2).jpeg` | Matched Pair |
| FC-CL-046 | 7 Chakra Gemstone Wishing Tree | Showpieces & Sculptures | `batch-2/WhatsApp Image 2026-11-27 at 12.45.03 PM.jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.49.16 PM (1).jpeg` | Matched Pair |
| FC-CL-047 | Decorative Victoria London Pedestal Table Clock | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM (2).jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.48.52 PM (1).jpeg` | Matched Pair |
| FC-CL-048 | Decorative Steering / Ship Wheel Table Clock | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.48.52 PM.jpeg` | Matched Pair |
| FC-CL-049 | Brass Work Decorative Wall Clock (Black Outer Ring) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.57 PM (1).jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.48.53 PM.jpeg` | Matched Pair |
| FC-CL-050 | Grand Wooden Pendulum Wall Clock (Watch Strap Design) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.56 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.48.56 PM (1).jpeg` | Matched Pair |
| FC-CL-051 | Decorative Owl Table Clock (Ullu Desk Clock) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.55 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.04 PM.jpeg` | Matched Pair |
| FC-CL-052 | Marble Stone Decorative Clock (Floral Round Frame) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.52 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.06 PM.jpeg` | Matched Pair |
| FC-CL-053 | Village Clocksmith Round Brass Wall Clock (Roman) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.45.05 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.12 PM.jpeg` | Matched Pair |
| FC-CL-054 | Brass Work Wall Clock (Square/Octagon Roman) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.45.05 PM (1).jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.13 PM (2).jpeg` | Matched Pair |
| FC-CL-055 | Marble Stone Decorative Clock (Peacock Motif) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.45.03 PM (1).jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.14 PM (1).jpeg` | Matched Pair |
| FC-CL-056 | Royal Enfield Motorcycle Table Clock | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.45.02 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.15 PM (1).jpeg` | Matched Pair |
| FC-CL-057 | Classic Victoria London Table Clock on Stand | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.54 PM (1).jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.15 PM (2).jpeg` | Matched Pair |
| FC-CL-058 | Vintage Globe / Swivel Desk Clock | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.54 PM.jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.15 PM.jpeg` | Matched Pair |
| FC-CL-059 | Brass Work Decorative Wall Clock (Floral Engraved Arabic) | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.45.04 PM (2).jpeg` | `batch-3/WhatsApp Image 2026-11-27 at 12.49.16 PM.jpeg` | Matched Pair |
| FC-CL-039-VAR | Swan Pair Decorative Bowl Set (Antique Silver Variant) | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM (2).jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM (1).jpeg` | Color Variant (Shared Sheet) |
| FC-CL-042-VAR | Tortoise Design Decorative Plate (Silver Variant) | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM (2).jpeg` | `batch-2/WhatsApp Image 2026-11-27 at 12.48.58 PM.jpeg` | Color Variant (Shared Sheet) |
| FC-CL-060 | Ganesha Money Tree with Evil Eye Flowers | Showpieces & Sculptures | *Missing Standalone Photo* | `batch-1/WhatsApp Image 2026-11-27 at 12.48.57 PM (1).jpeg` | Info Sheet Only (Missing Photo) |
| FC-CL-061 | Handwoven Bamboo Storage Rack (3-Tier) | Furniture & Seating | *Missing Standalone Photo* | `batch-1/WhatsApp Image 2026-11-27 at 12.49.10 PM (1).jpeg` | Info Sheet Only (Missing Photo) |
| FC-CL-062 | Handcrafted Rajasthani Folk Lady with Flower | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.07 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-063 | Trio of Rajasthani Folk Musicians (Set of 3) | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-064 | Bamboo Mudda Stool (Green & Yellow Weave - 16") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-065 | Bamboo Mudda Stool (Black & Natural - 12.5") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.11 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-066 | Bamboo Mudda Stool (Red & Yellow - 12") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM (2).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-067 | African Tribal Lady Bust Sculpture Pair | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-068 | Vintage Handcrafted Metal Motorcycle Model (Cruiser) | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.14 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-069 | Bamboo Mudda Stool (Blue & Red Weave - 14") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-070 | Vintage Mini Metal Motorcycle Figurine | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM (2).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-071 | Bamboo Mudda Stool (Black & Red - Low 10") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-072 | Handcrafted Metal Angel Figurine with Folded Hands | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-073 | Set of 3 Standing Rajasthani Folk Musicians on Chowki | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM (2).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-074 | Rajasthani Folk Musician on Low Chowki Stool | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.18 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-075 | Sarkanda Mudda Stool (Natural Rope - Large 15.5") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.18 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-076 | Handcrafted Metal Folk Acrobat with Stick | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.19 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-077 | Electric Fireplace LED Decorative Flame Heater | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM (2).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-078 | Wooden Handcrafted Desk Organizer / Pen Stand | Functional Decor & Organizers | `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-079 | Rajasthani Folk Woman with Diya in Decorative Arch Frame | Showpieces & Sculptures | `batch-1/WhatsApp Image 2026-11-27 at 12.45.22 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-080 | Sarkanda Mudda Stool (Natural Rope - Medium 12.5") | Furniture & Seating | `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-081 | Krishna Face Wall Hanging with Flute | Wall Decor & Art | `batch-1/WhatsApp Image 2026-11-27 at 12.45.26 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-082 | Golden Deer / Reindeer Showpiece Pair | Showpieces & Sculptures | `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-083 | Antique Peacock Diya Stand with Hanging Bells | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.45.04 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-084 | Silver Carved Shankh (Conch Shell) on Tripod Stand | Showpieces & Sculptures | `batch-2/WhatsApp Image 2026-11-27 at 12.45.04 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-085 | Parrot Double Diya Stand on Branch | Functional Decor & Organizers | `batch-2/WhatsApp Image 2026-11-27 at 12.45.06 PM.jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |
| FC-CL-086 | Brass Gimbal Desk Clock on Arch with Compass Base | Clocks & Timepieces | `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM (1).jpeg` | *Missing Info Sheet* | Photo Only (Missing Info Sheet) |

## 4. Products Requiring Manual Verification & Client Decisions

The following items require client confirmation or asset clarification before website publishing:

### A. Standalone Product Photographs Missing Specification Sheets (25 Products)

> [!IMPORTANT]
> These 25 products currently have high-resolution standalone photographs (many with embedded physical dimensions), but **no corresponding specification sheets** were provided in the source folders. Preliminary dimensions and descriptions have been extracted visually below for client review.

| Product ID | Product Name | Photo Image File | Extracted Dimensions | Material & Finish | Action Required |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FC-CL-062 | Handcrafted Rajasthani Folk Lady with Flower | `batch-1/WhatsApp Image 2026-11-27 at 12.45.07 PM (1).jpeg` | Height: 13.5 in, Width: 9 in | Handpainted Metal (Iron) (Yellow, Green & Multicolour Enamel) | Provide official product copy / price or approve extracted specs |
| FC-CL-063 | Trio of Rajasthani Folk Musicians (Set of 3) | `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM.jpeg` | Height: 13.5 in, Width: 5 in (each) | Handpainted Metal (Green, Cyan, Magenta & Gold Turbans) | Provide official product copy / price or approve extracted specs |
| FC-CL-064 | Bamboo Mudda Stool (Green & Yellow Weave - 16") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM (1).jpeg` | Height: 16 in, Width: 15 in | Sarkanda Reed & Bamboo, Nylon Cord (Green, Yellow & Natural Reed) | Provide official product copy / price or approve extracted specs |
| FC-CL-065 | Bamboo Mudda Stool (Black & Natural - 12.5") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.11 PM.jpeg` | Height: 12.5 in, Width: 12.5 in | Natural Reed & Bamboo, Cotton Cord (Natural Beige with Black Quarter Weave) | Provide official product copy / price or approve extracted specs |
| FC-CL-066 | Bamboo Mudda Stool (Red & Yellow - 12") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM (2).jpeg` | Height: 12 in, Width: 14 in | Natural Reed & Bamboo (Red & Yellow Checked Top) | Provide official product copy / price or approve extracted specs |
| FC-CL-067 | African Tribal Lady Bust Sculpture Pair | `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM (1).jpeg` | Height: 12.5 in, Width: 13.5 in (pair span) | Resin (Matte Black Skin with Gold Floral Turban & Jewel Necklaces) | Provide official product copy / price or approve extracted specs |
| FC-CL-068 | Vintage Handcrafted Metal Motorcycle Model (Cruiser) | `batch-1/WhatsApp Image 2026-11-27 at 12.45.14 PM (1).jpeg` | Height: 5 in, Width: 8 in | Recycled Metal / Iron (Copper & Antique Bronze Finish) | Provide official product copy / price or approve extracted specs |
| FC-CL-069 | Bamboo Mudda Stool (Blue & Red Weave - 14") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM (1).jpeg` | Height: 14 in, Width: 14 in | Bamboo & Braided Cord (Blue & Red Contrast Weave) | Provide official product copy / price or approve extracted specs |
| FC-CL-070 | Vintage Mini Metal Motorcycle Figurine | `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM (2).jpeg` | Height: 3 in, Width: 6.5 in | Metal / Iron (Antique Copper Finish) | Provide official product copy / price or approve extracted specs |
| FC-CL-071 | Bamboo Mudda Stool (Black & Red - Low 10") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM.jpeg` | Height: 10 in, Width: 12.5 in | Sarkanda Cane & Braided Cord (Black, Red & Yellow Accent) | Provide official product copy / price or approve extracted specs |
| FC-CL-072 | Handcrafted Metal Angel Figurine with Folded Hands | `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM (1).jpeg` | Height: 14 in, Width: 7 in | Perforated Metal (Iron) (Antique Gold & Dark Patina) | Provide official product copy / price or approve extracted specs |
| FC-CL-073 | Set of 3 Standing Rajasthani Folk Musicians on Chowki | `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM (2).jpeg` | Height: 14.5 in, Width: 6 in (each) | Handpainted Metal (Red, Yellow & Green Turbans with Traditional Dhotis) | Provide official product copy / price or approve extracted specs |
| FC-CL-074 | Rajasthani Folk Musician on Low Chowki Stool | `batch-1/WhatsApp Image 2026-11-27 at 12.45.18 PM (1).jpeg` | Height: 9.5 in, Width: 7.5 in | Handpainted Metal & Fabric/Wood Chowki (Multicolour with Red Turban) | Provide official product copy / price or approve extracted specs |
| FC-CL-075 | Sarkanda Mudda Stool (Natural Rope - Large 15.5") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.18 PM.jpeg` | Height: 15.5 in, Width: 15.5 in | Natural Sarkanda Reed & Sann Rope (Pure Natural Golden Jute/Sarkanda) | Provide official product copy / price or approve extracted specs |
| FC-CL-076 | Handcrafted Metal Folk Acrobat with Stick | `batch-1/WhatsApp Image 2026-11-27 at 12.45.19 PM (1).jpeg` | Height: 12.5 in, Width: 7.5 in | Metal (Iron) (Yellow Patterned Kurta with Red Turban) | Provide official product copy / price or approve extracted specs |
| FC-CL-077 | Electric Fireplace LED Decorative Flame Heater | `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM (2).jpeg` | Height: 8.5 in, Width: 23.5 in | Metal Chassis & Tempered Glass (Black Frame with Glowing Red Ember Flame Simulation) | Provide official product copy / price or approve extracted specs |
| FC-CL-078 | Wooden Handcrafted Desk Organizer / Pen Stand | `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM.jpeg` | Height: 4 in, Width: 7.5 in | Handpainted Wood (Green & Royal Purple with Floral Embossing) | Provide official product copy / price or approve extracted specs |
| FC-CL-079 | Rajasthani Folk Woman with Diya in Decorative Arch Frame | `batch-1/WhatsApp Image 2026-11-27 at 12.45.22 PM.jpeg` | Height: 10.5 in, Width: 9.5 in | Metal & Handpainted Wooden Arch Frame (Multicolour Red, Green, Blue on Gold Frame) | Provide official product copy / price or approve extracted specs |
| FC-CL-080 | Sarkanda Mudda Stool (Natural Rope - Medium 12.5") | `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM (1).jpeg` | Height: 12.5 in, Width: 12.5 in | Natural Sarkanda Reed & Sann Rope (Natural Sarkanda Beige) | Provide official product copy / price or approve extracted specs |
| FC-CL-081 | Krishna Face Wall Hanging with Flute | `batch-1/WhatsApp Image 2026-11-27 at 12.45.26 PM (1).jpeg` | Height: 15 in, Width: 15 in | Metal (Iron / Brass Alloy) (Antique Copper & Multicolour Enamel) | Provide official product copy / price or approve extracted specs |
| FC-CL-082 | Golden Deer / Reindeer Showpiece Pair | `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (1).jpeg` | Height: 34 in, Width: 13 in (pair span) | Cast Metal (Antique Textured Gold) | Provide official product copy / price or approve extracted specs |
| FC-CL-083 | Antique Peacock Diya Stand with Hanging Bells | `batch-2/WhatsApp Image 2026-11-27 at 12.45.04 PM (1).jpeg` | Height: 10 in, Width: 7 in | Solid Brass / Metal Alloy (Antique Silver / Pewter Finish) | Provide official product copy / price or approve extracted specs |
| FC-CL-084 | Silver Carved Shankh (Conch Shell) on Tripod Stand | `batch-2/WhatsApp Image 2026-11-27 at 12.45.04 PM.jpeg` | Height: 4 in, Width: 8 in | Metal Alloy with Silver Polish (Antique Silver) | Provide official product copy / price or approve extracted specs |
| FC-CL-085 | Parrot Double Diya Stand on Branch | `batch-2/WhatsApp Image 2026-11-27 at 12.45.06 PM.jpeg` | Height: 7.5 in, Width: 6.5 in | Metal Alloy (Antique Silver Polish) | Provide official product copy / price or approve extracted specs |
| FC-CL-086 | Brass Gimbal Desk Clock on Arch with Compass Base | `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM (1).jpeg` | Height: 6 in, Width: 4 in | Solid Brass & Glass (Polished Gold Brass) | Provide official product copy / price or approve extracted specs |

### B. Specification Sheets Missing Standalone Photographs (2 Products)

> [!WARNING]
> Complete specifications and descriptions are available for these 2 products in their information sheets, but **no standalone, high-resolution product photographs** were provided.

| Product ID | Product Name | Specification Sheet File | Specified Dimensions | Material | Action Required |
| :--- | :--- | :--- | :--- | :--- | :--- |
| FC-CL-060 | Ganesha Money Tree with Evil Eye Flowers | `batch-1/WhatsApp Image 2026-11-27 at 12.48.57 PM (1).jpeg` | Height: 10 in, Width: 8 in | Polyresin & Crystal Wire | Provide clean standalone product photo, or crop from sheet |
| FC-CL-061 | Handwoven Bamboo Storage Rack (3-Tier) | `batch-1/WhatsApp Image 2026-11-27 at 12.49.10 PM (1).jpeg` | Height: 30 in, Width: 19.5 in | Natural Bamboo with Handwoven Rope | Provide clean standalone product photo, or crop from sheet |

### C. Colorway Variants Sharing an Information Sheet (2 Products)

> [!NOTE]
> The client provided two distinct standalone product photos showing silver/pewter versions of items that share specification sheets with their gold counterparts. We recommend listing them as color variant options under the same product family.

| Variant ID | Variant Product Name | Primary Photo | Base Product ID & Sheet | Finish Contrast |
| :--- | :--- | :--- | :--- | :--- |
| FC-CL-039-VAR | Swan Pair Decorative Bowl Set (Antique Silver Variant) | `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM (2).jpeg` | Shares sheet with base product (`batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM (1).jpeg`) | Antique Silver Finish |
| FC-CL-042-VAR | Tortoise Design Decorative Plate (Silver Variant) | `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM (2).jpeg` | Shares sheet with base product (`batch-2/WhatsApp Image 2026-11-27 at 12.48.58 PM.jpeg`) | Antique Silver Finish |

### D. Identical Binary Duplicate Images (1 File)

| Duplicate File | Master File | Match Mechanism | Status |
| :--- | :--- | :--- | :--- |
| `batch-1/WhatsApp Image 2026-11-27 at 12.49.04 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.04 PM (1).jpeg` | MD5 Checksum: `29be976d8b0e77478d38aa8d8d3e92eb` | Safely ignored; exact duplicate of description sheet for `FC-CL-013` |

### E. Cross-Batch Matched Product (1 Product)

| Product ID | Product Name | Primary Photo Location | Description Sheet Location | Reason / Resolution |
| :--- | :--- | :--- | :--- | :--- |
| `FC-CL-036` | Ganesh Ji on Om Base Showpiece | `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (2).jpeg` | `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM (2).jpeg` | Client placed photograph in Batch 2 and corresponding information sheet in Batch 1. Matched via identical 8" x 6" Om base carving and seated Ganesha. |

## 5. Detailed Product Specifications Catalog

Below is the complete specification breakdown for all 88 products, organized systematically by category.

### Category: Clocks & Timepieces (14 Items)

#### [FC-CL-047] Decorative Victoria London Pedestal Table Clock
- **Hindi Title:** डेकोरेटिव टेबल क्लॉक (विक्टोरिया लंदन पेडस्टल)
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 4 in, Width: 2.5 in
- **Material:** Solid Brass & Metal
- **Color / Finish:** Polished Golden Brass
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM (2).jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.48.52 PM (1).jpeg`
- **Description & Features:** Compact spherical table timepiece with Roman numeral dial inscribed 'Victoria London 1876' on a flared bell pedestal.

#### [FC-CL-048] Decorative Steering / Ship Wheel Table Clock
- **Hindi Title:** डेकोरेटिव टेबल क्लॉक (स्टीयरिंग / शिप व्हील)
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 5 in, Width: 3 in
- **Material:** Metal & Brass
- **Color / Finish:** Antique Golden Polish
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.48.52 PM.jpeg`
- **Description & Features:** Nautical themed desk clock suspended inside a mariner's ship steering wheel supported by twin brass column pillars.

#### [FC-CL-049] Brass Work Decorative Wall Clock (Black Outer Ring)
- **Hindi Title:** ब्रास वर्क डेकोरेटिव वॉल क्लॉक (ब्लैक रिंग)
- **Category / Subcategory:** Clocks & Timepieces / Brass & Wooden Wall Clocks
- **Dimensions:** 12 in x 12 in
- **Material:** Pure Brass (पीतल), Wood, Quartz Movement
- **Color / Finish:** Black Wood Outer Rim with Antique Brass Bezel
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.57 PM (1).jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.48.53 PM.jpeg`
- **Description & Features:** Circular luxury wall clock inscribed 'Village Clockwork Birmingham 1792' with silent quartz sweep and brass embossing.

#### [FC-CL-050] Grand Wooden Pendulum Wall Clock (Watch Strap Design)
- **Hindi Title:** डेकोरेटिव ग्रैंड वॉल क्लॉक (वॉच स्ट्रैप डिज़ाइन)
- **Category / Subcategory:** Clocks & Timepieces / Brass & Wooden Wall Clocks
- **Dimensions:** Height: 30 in, Width: 8.5 in
- **Material:** Natural Seasoned Wood & Brass
- **Color / Finish:** Dark Walnut Finish with Antique Brass Fixtures
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.56 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.48.56 PM (1).jpeg`
- **Description & Features:** Dramatic 30-inch elongated wall clock designed to resemble a gigantic antique leather/wooden wrist watch strap.

#### [FC-CL-051] Decorative Owl Table Clock (Ullu Desk Clock)
- **Hindi Title:** डेकोरेटिव उल्लू टेबल क्लॉक
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 8 in, Width: 5 in
- **Material:** Cast Metal, Handpainted
- **Color / Finish:** Multicolour Rajasthani Enamel Painting
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.55 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.04 PM.jpeg`
- **Description & Features:** Handpainted wise owl figurine with an analog clock dial embedded in its chest, embellished with bright ethnic folk motifs.

#### [FC-CL-052] Marble Stone Decorative Clock (Floral Round Frame)
- **Hindi Title:** मार्बल स्टोन (संगमरमर) डेकोरेटिव क्लॉक
- **Category / Subcategory:** Clocks & Timepieces / Marble Stone Clocks
- **Dimensions:** Height: 4 in, Width: 4 in
- **Material:** Real Makrana Marble Stone, Kundan & Beads
- **Color / Finish:** Handpainted Red, Gold & Green Meenakari
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.52 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.06 PM.jpeg`
- **Description & Features:** Hand-carved white marble disc desk clock decorated with gold leaf foil, raised embossed enamel, and embedded sparkling crystals.

#### [FC-CL-053] Village Clocksmith Round Brass Wall Clock (Roman)
- **Hindi Title:** विलेज क्लॉकस्मिथ राउंड ब्रास वॉल क्लॉक
- **Category / Subcategory:** Clocks & Timepieces / Brass & Wooden Wall Clocks
- **Dimensions:** 12 in x 12 in
- **Material:** Pure Brass (पीतल) & Wood
- **Color / Finish:** Antique Brass Floral Embossed Rim
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.45.05 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.12 PM.jpeg`
- **Description & Features:** Ornate floral repousse brass wall clock with classic Roman numeral parchment dial and antique Birmingham clockmakers crest.

#### [FC-CL-054] Brass Work Wall Clock (Square/Octagon Roman)
- **Hindi Title:** ब्रास वर्क वॉल क्लॉक (ऑक्टागोनल रोमन)
- **Category / Subcategory:** Clocks & Timepieces / Brass & Wooden Wall Clocks
- **Dimensions:** 12 in x 12 in
- **Material:** Pure Brass & Wood
- **Color / Finish:** Antique Gold Brass Beveled Edge
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.45.05 PM (1).jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.13 PM (2).jpeg`
- **Description & Features:** Octagonal beveled brass wall clock with corner acanthus reliefs and Roman index, running on a silent quartz mechanism.

#### [FC-CL-055] Marble Stone Decorative Clock (Peacock Motif)
- **Hindi Title:** मार्बल स्टोन डेकोरेटिव क्लॉक (मयूर डिज़ाइन)
- **Category / Subcategory:** Clocks & Timepieces / Marble Stone Clocks
- **Dimensions:** Height: 4 in, Width: 4 in
- **Material:** Real Marble Stone with Meenakari & Kundan
- **Color / Finish:** Red & Gold Base with Vibrant Blue/Green Peacock
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.45.03 PM (1).jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.14 PM (1).jpeg`
- **Description & Features:** Pure marble table clock handpainted with an auspicious dancing peacock along the dial arch, encrusted with kundan stones.

#### [FC-CL-056] Royal Enfield Motorcycle Table Clock
- **Hindi Title:** रॉयल एनफील्ड मोटरसाइकिल टेबल क्लॉक
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 7 in, Length: 11.5 in
- **Material:** Cast Metal Alloy
- **Color / Finish:** Red Fuel Tank with Gold Chassis & Spoke Wheels
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.45.02 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.15 PM (1).jpeg`
- **Description & Features:** Sculptural Bullet motorcycle scale model with an analog clock dial cleverly integrated into the engine crankcase.

#### [FC-CL-057] Classic Victoria London Table Clock on Stand
- **Hindi Title:** क्लासिक विक्टोरिया लंदन टेबल क्लॉक (स्टैंड)
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 3 in, Width: 3 in
- **Material:** Metal & Wood Base
- **Color / Finish:** Antique Brown & Brass
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.54 PM (1).jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.15 PM (2).jpeg`
- **Description & Features:** Miniature vintage pocket-watch style clock mounted inside an arched wire bracket on a beveled wooden desk stand.

#### [FC-CL-058] Vintage Globe / Swivel Desk Clock
- **Hindi Title:** विंटेज ग्लोब / स्विवेल डेस्क क्लॉक
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 4 in, Width: 2.5 in
- **Material:** Metal
- **Color / Finish:** Antique Bronze / Brass
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.54 PM.jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.15 PM.jpeg`
- **Description & Features:** Tilting gimbal spherical timepiece mounted between twin prongs on an antique turn-of-the-century pedestal.

#### [FC-CL-059] Brass Work Decorative Wall Clock (Floral Engraved Arabic)
- **Hindi Title:** ब्रास वर्क डेकोरेटिव वॉल क्लॉक (फ्लोरल अरेबिक)
- **Category / Subcategory:** Clocks & Timepieces / Brass & Wooden Wall Clocks
- **Dimensions:** 12 in x 12 in
- **Material:** Pure Brass (पीतल) & Wood
- **Color / Finish:** Antique Brass with Clear Arabic Numerals
- **Matching Status:** Matched Pair (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.45.04 PM (2).jpeg`
- **Description Sheet:** `batch-3/WhatsApp Image 2026-11-27 at 12.49.16 PM.jpeg`
- **Description & Features:** Embossed brass floral border wall clock featuring bold Arabic hour markers for easy legibility and royal ambiance.

#### [FC-CL-086] Brass Gimbal Desk Clock on Arch with Compass Base
- **Hindi Title:** ब्रास गिम्बल डेस्क क्लॉक (कंपास बेस सहित)
- **Category / Subcategory:** Clocks & Timepieces / Vintage Table Clocks
- **Dimensions:** Height: 6 in, Width: 4 in
- **Material:** Solid Brass & Glass
- **Color / Finish:** Polished Gold Brass
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-3)
- **Primary Photo:** `batch-3/WhatsApp Image 2026-11-27 at 12.44.53 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Maritime swivel clock suspended in a brass horseshoe stirrup above an integrated magnetic navigational compass base.

### Category: Functional Decor & Organizers (18 Items)

#### [FC-CL-007] Handcrafted Metal Bird Key Holder
- **Hindi Title:** हैंडक्राफ्टेड मेटल बर्ड की-होल्डर
- **Category / Subcategory:** Functional Decor & Organizers / Wall Key Holders
- **Dimensions:** Height: 5 in, Width: 7 in
- **Material:** Metal (Iron)
- **Color / Finish:** Blue, Green & Gold Handpainted
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.19 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.56 PM.jpeg`
- **Description & Features:** Wrought iron wall key rack featuring a handpainted blue songbird perched on a blossoming vine with 3 sturdy key hooks.

#### [FC-CL-009] Handcrafted Metal Train Pen Stand
- **Hindi Title:** हैंडक्राफ्टेड मेटल ट्रेन पेन स्टैंड
- **Category / Subcategory:** Functional Decor & Organizers / Desk Caddies & Pen Stands
- **Dimensions:** Height: 6 in, Width: 10 in
- **Material:** Metal (Iron)
- **Color / Finish:** Multicolour Handpainted (Red, Yellow, Blue)
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.58 PM (2).jpeg`
- **Description & Features:** Vintage steam locomotive engine desk organizer with a cylindrical mesh pen cup as the smokestack and rolling iron wheels.

#### [FC-CL-010] Handcrafted Metal Motorcycle Pen Stand
- **Hindi Title:** हैंडक्राफ्टेड मेटल मोटरसाइकिल पेन स्टैंड
- **Category / Subcategory:** Functional Decor & Organizers / Desk Caddies & Pen Stands
- **Dimensions:** Height: 7 in, Width: 10.5 in
- **Material:** Metal (Iron)
- **Color / Finish:** Red, Black & Antique Gold
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.14 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.02 PM (1).jpeg`
- **Description & Features:** Classic cruiser motorcycle desk organizer with sidecar perforated cylindrical pen basket, crafted from scrap metal nuts and rods.

#### [FC-CL-012] Handcrafted Metal Cycle Pen Stand (Tricycle Rickshaw)
- **Hindi Title:** हैंडक्राफ्टेड मेटल साइकिल पेन स्टैंड (रिक्शा)
- **Category / Subcategory:** Functional Decor & Organizers / Desk Caddies & Pen Stands
- **Dimensions:** Height: 9.5 in, Width: 13 in
- **Material:** High-Quality Metal (Iron)
- **Color / Finish:** Antique Gold with Handpainted Art
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.03 PM (2).jpeg`
- **Description & Features:** Detailed passenger tricycle rickshaw model with an integrated wire mesh pen holder basket on the passenger seat.

#### [FC-CL-015] Handcrafted Metal Peacock Key Holder (5 Hooks)
- **Hindi Title:** हैंडक्राफ्टेड मेटल मयूर की-होल्डर (5 हुक)
- **Category / Subcategory:** Functional Decor & Organizers / Wall Key Holders
- **Dimensions:** Height: 9 in, Width: 15 in
- **Material:** Metal (Iron)
- **Color / Finish:** Multicolour Handpainted with Peacock Motif
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.09 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.05 PM (1).jpeg`
- **Description & Features:** Large ornate entryway wall key rail with a crowned peacock centerpiece, decorative leaf branches, and 5 heavy-duty metal hanging hooks.

#### [FC-CL-037] Elephant Design Decorative Glass Bowl (Large)
- **Hindi Title:** हाथी डिज़ाइन डेकोरेटिव बाउल (बड़ा - ग्लास बाउल)
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Height: 7.5 in, Width: 6 in
- **Material:** Metal Base & Scalloped Glass Bowl
- **Color / Finish:** Antique Silver Elephant with Amber Glass Top
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.51 PM (1).jpeg`
- **Description & Features:** Decor bowl supported by a silver metal elephant with raised trunk, holding a faceted flower petal glass dish for dry fruits or potpourri.

#### [FC-CL-038] Elephant Design Decorative Metal Bowl
- **Hindi Title:** हाथी डिज़ाइन डेकोरेटिव बाउल (मेटल बाउल)
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Height: 6 in, Width: 6 in
- **Material:** Cast Metal
- **Color / Finish:** Antique Silver Finish
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.54 PM.jpeg`
- **Description & Features:** All-metal offering bowl held aloft by an intricately carved trunk-up elephant, ideal for temple prasad or coffee table potpourri.

#### [FC-CL-039] Swan Pair Decorative Bowl Set
- **Hindi Title:** हंस जोड़ी डेकोरेटिव बाउल सेट
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Height: 6 in, Width: 6 in (each)
- **Material:** Metal
- **Color / Finish:** Antique Gold Finish (Silver variant available)
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (3).jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM (1).jpeg`
- **Description & Features:** Pair of gracefully curved swan figurines whose hollow bodies serve as snack, mouth-freshener, or candle holders.

#### [FC-CL-040] Elegant Swan Serving Tray
- **Hindi Title:** एलिगेंट स्वान ट्रे
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Height: 4 in, Width: 7.5 in
- **Material:** Metal
- **Color / Finish:** Antique Silver Finish
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM (1).jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM.jpeg`
- **Description & Features:** Sculpted swan platter with wide spread feather-textured wing bowl for serving dry fruits or organizing rings and jewelry.

#### [FC-CL-042] Tortoise Design Decorative Plate (Vastu Kachhua Thali)
- **Hindi Title:** कछुआ डिज़ाइन डेकोरेटिव प्लेट
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Diameter: approx 8 in
- **Material:** Metal & Embossed Glass Plate
- **Color / Finish:** Gold Border (Silver variant available)
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM (1).jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.58 PM.jpeg`
- **Description & Features:** Vastu prosperity tortoise figure mounted in the center of an embossed clear plate with wide repousse metal filigree rim.

#### [FC-CL-045] Peacock Leaf Decorative Tray
- **Hindi Title:** मोर पत्ती डिज़ाइन डेकोरेटिव ट्रे
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Length: 10 in, Height: 4 in
- **Material:** Premium Metal Alloy
- **Color / Finish:** Antique Silver Finish
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.00 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.49.10 PM (2).jpeg`
- **Description & Features:** Sculptural serving dish shaped like a fan of peacock plumage with a crowned peacock statuette standing along the rim.

#### [FC-CL-039-VAR] Swan Pair Decorative Bowl Set (Antique Silver Variant)
- **Hindi Title:** हंस जोड़ी डेकोरेटिव बाउल सेट (सिल्वर)
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Height: 6 in, Width: 6 in (each)
- **Material:** Metal
- **Color / Finish:** Antique Silver Finish
- **Matching Status:** Color Variant (Shared Sheet) (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.59 PM (2).jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.55 PM (1).jpeg`
- **Description & Features:** Silver color variant of the dual swan bowl set sharing specifications with FC-CL-039.

#### [FC-CL-042-VAR] Tortoise Design Decorative Plate (Silver Variant)
- **Hindi Title:** कछुआ डिज़ाइन डेकोरेटिव प्लेट (सिल्वर)
- **Category / Subcategory:** Functional Decor & Organizers / Trays & Decorative Bowls
- **Dimensions:** Diameter: approx 8 in
- **Material:** Metal & Embossed Glass Plate
- **Color / Finish:** Antique Silver Finish
- **Matching Status:** Color Variant (Shared Sheet) (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.58 PM (2).jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.58 PM.jpeg`
- **Description & Features:** Silver finish variant of the Vastu kachhua prosperity plate sharing specifications with FC-CL-042.

#### [FC-CL-068] Vintage Handcrafted Metal Motorcycle Model (Cruiser)
- **Hindi Title:** विंटेज मेटल मोटरसाइकिल मॉडल (क्रूजर)
- **Category / Subcategory:** Functional Decor & Organizers / Desk Caddies & Pen Stands
- **Dimensions:** Height: 5 in, Width: 8 in
- **Material:** Recycled Metal / Iron
- **Color / Finish:** Copper & Antique Bronze Finish
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.14 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Hand-welded miniature chopper motorcycle showpiece with functional kickstand and ball-bearing wheels.

#### [FC-CL-077] Electric Fireplace LED Decorative Flame Heater
- **Hindi Title:** इलेक्ट्रिक फायरप्लेस एलईडी डेकोरेटिव हीटर
- **Category / Subcategory:** Functional Decor & Organizers / Specialty Decor & Organizers
- **Dimensions:** Height: 8.5 in, Width: 23.5 in
- **Material:** Metal Chassis & Tempered Glass
- **Color / Finish:** Black Frame with Glowing Red Ember Flame Simulation
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM (2).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Modern electric hearth log fire simulation unit with warm ambient dancing flame LED effects for wall niches and TV consoles.

#### [FC-CL-078] Wooden Handcrafted Desk Organizer / Pen Stand
- **Hindi Title:** वुडन हैंडक्राफ्टेड डेस्क ऑर्गेनाइज़र / पेन स्टैंड
- **Category / Subcategory:** Functional Decor & Organizers / Desk Caddies & Pen Stands
- **Dimensions:** Height: 4 in, Width: 7.5 in
- **Material:** Handpainted Wood
- **Color / Finish:** Green & Royal Purple with Floral Embossing
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Compartmentalized wooden desktop stationery caddy with embossed Indian floral artwork for pens, scissors, and visiting cards.

#### [FC-CL-083] Antique Peacock Diya Stand with Hanging Bells
- **Hindi Title:** एंटीक मयूर दीया स्टैंड (घंटियों सहित)
- **Category / Subcategory:** Functional Decor & Organizers / Pooja & Diya Stands
- **Dimensions:** Height: 10 in, Width: 7 in
- **Material:** Solid Brass / Metal Alloy
- **Color / Finish:** Antique Silver / Pewter Finish
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.04 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Temple ritual oil lamp stand surmounted by a crowned peacock holding dangling ghungroo bells below the oil saucer.

#### [FC-CL-085] Parrot Double Diya Stand on Branch
- **Hindi Title:** तोता जोड़ी दीया स्टैंड (डाल पर तोते)
- **Category / Subcategory:** Functional Decor & Organizers / Pooja & Diya Stands
- **Dimensions:** Height: 7.5 in, Width: 6.5 in
- **Material:** Metal Alloy
- **Color / Finish:** Antique Silver Polish
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.06 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Two companion parrots perched along a curved tree branch beside an open lotus-petal oil lamp bowl on a pedestal.

### Category: Furniture & Seating (18 Items)

#### [FC-CL-018] Handwoven Bamboo Mudda Chair (Standard)
- **Hindi Title:** हैंडवोवन बैम्बू मुड्ढा कुर्सी (स्टैंडर्ड)
- **Category / Subcategory:** Furniture & Seating / Mudda Chairs
- **Dimensions:** Height: 21.5 in, Width: 18 in
- **Material:** Natural Bamboo & Cotton/Nylon Rope
- **Color / Finish:** Multicolour (Red, Yellow, Green, Blue)
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.20 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.07 PM (1).jpeg`
- **Description & Features:** Classic low-back Sarkanda bamboo mudda armchair with multicolor braided rope seat and durable cane framing.

#### [FC-CL-019] Handwoven Bamboo Mudda Chair (Medium - Yellow & Blue)
- **Hindi Title:** हैंडवोवन बैम्बू मुड्ढा कुर्सी (मीडियम - पीला व नीला)
- **Category / Subcategory:** Furniture & Seating / Mudda Chairs
- **Dimensions:** Height: 26.5 in, Width: 20 in
- **Material:** Natural Bamboo & Handwoven Rope
- **Color / Finish:** Yellow & Blue
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.07 PM (2).jpeg`
- **Description & Features:** Medium back ergonomic bamboo mudda chair with geometric blue and yellow rope weave, suitable for veranda and outdoor lounges.

#### [FC-CL-021] Handwoven Bamboo Mudda Table (Medium)
- **Hindi Title:** हैंडवोवन बैम्बू मुड्ढा मेज (मीडियम)
- **Category / Subcategory:** Furniture & Seating / Mudda Tables
- **Dimensions:** Height: 16 in, Width: 21 in
- **Material:** Natural Bamboo with Handwoven Rope
- **Color / Finish:** Yellow, Blue, Red & Green
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM (1).jpeg`
- **Description & Features:** Circular handcrafted bamboo coffee/center table with colorful woven rim and solid fluted cane stalk pedestal.

#### [FC-CL-023] Handwoven Bamboo Mudda Table (Large)
- **Hindi Title:** हैंडवोवन बैम्बू मुड्ढा मेज (बड़ा आकार)
- **Category / Subcategory:** Furniture & Seating / Mudda Tables
- **Dimensions:** Height: 19 in, Width: 29 in
- **Material:** Natural Bamboo with Handwoven Rope
- **Color / Finish:** Red & Yellow Multicolour
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.07 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM.jpeg`
- **Description & Features:** Large traditional living room center table with a 29-inch wide flat slatted bamboo top and red/yellow geometric woven border.

#### [FC-CL-024] Handwoven Cane Chair & Stool Set (3 Pcs)
- **Hindi Title:** हैंडवोवन केन कुर्सी व स्टूल सेट (3 पीस सेट)
- **Category / Subcategory:** Furniture & Seating / Seating Sets
- **Dimensions:** Chair: Height 32 in, Width 26 in | Stool: Height 12.5 in, Width 17.5 in
- **Material:** Natural Cane (Rattan)
- **Color / Finish:** Natural Brown
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.09 PM (1).jpeg`
- **Description & Features:** Complete 3-piece balcony lounge set comprising 2 curved wingback cane chairs and 1 matching cylindrical cane footstool/table.

#### [FC-CL-025] Handwoven Bamboo Mudda Stool (Black & Natural)
- **Hindi Title:** हैंडवोवन बैम्बू मुड्ढा स्टूल (काला व प्राकृतिक)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 15 in, Width: 15 in
- **Material:** Natural Bamboo with Handwoven Rope
- **Color / Finish:** Natural Beige & Black Weave
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.23 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.09 PM.jpeg`
- **Description & Features:** Standard 15x15 inch cylindrical mudda stool with contrasting black-and-natural rope seat, durable tyre-rubber ring base.

#### [FC-CL-026] Handwoven Cane Storage Rack (4-Tier)
- **Hindi Title:** हैंडवोवन केन स्टोरेज रैक (4-टियर)
- **Category / Subcategory:** Furniture & Seating / Storage Racks
- **Dimensions:** Height: 28 in, Width: 23.5 in
- **Material:** Natural Cane (Rattan)
- **Color / Finish:** Natural Brown
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.06 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.10 PM.jpeg`
- **Description & Features:** Multipurpose 4-shelf rattan organizer with slatted shelves and protective side lattice arches, ideal for books, shoes, and decor display.

#### [FC-CL-028] Handwoven Cane Stool (Square)
- **Hindi Title:** हैंडवोवन केन स्टूल (चौकोर)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 15 in, Width: 14 in
- **Material:** Natural Cane (Rattan)
- **Color / Finish:** Natural Brown
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.09 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.11 PM (2).jpeg`
- **Description & Features:** Square top handcrafted rattan stool with cross-braced open lattice side supports, serving as stool or side table.

#### [FC-CL-029] Handwoven Cane Stool (Round)
- **Hindi Title:** हैंडवोवन केन स्टूल (गोल)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 15 in, Width: 13 in
- **Material:** Natural Cane (Rattan)
- **Color / Finish:** Natural Brown
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.06 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.11 PM.jpeg`
- **Description & Features:** Round top rattan stool with woven rim and cross-latticed cane pillars, lightweight and sturdy for indoor/outdoor use.

#### [FC-CL-034] Handwoven Bamboo Mudda Chair (High Back / Ullucut)
- **Hindi Title:** हैंडवोवन बैम्बू मुड्ढा कुर्सी (हाई बैक / उल्लूकट)
- **Category / Subcategory:** Furniture & Seating / Mudda Chairs
- **Dimensions:** Height: 35.5 in, Width: 24 in
- **Material:** Natural Bamboo with Handwoven Rope
- **Color / Finish:** Red & Yellow
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.14 PM.jpeg`
- **Description & Features:** Premier extra-tall Ullucut high-back cane armchair providing head and neck support, handwoven with heavy-gauge red and yellow cord.

#### [FC-CL-061] Handwoven Bamboo Storage Rack (3-Tier)
- **Hindi Title:** हैंडवोवन बैम्बू स्टोरेज रैक (3-टियर)
- **Category / Subcategory:** Furniture & Seating / Storage Racks
- **Dimensions:** Height: 30 in, Width: 19.5 in
- **Material:** Natural Bamboo with Handwoven Rope
- **Color / Finish:** Natural Bamboo with Yellow & Red Weave
- **Matching Status:** Info Sheet Only (Missing Photo) (batch-1)
- **Primary Photo:** `N/A (Missing Standalone Photograph)`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.10 PM (1).jpeg`
- **Description & Features:** 3-shelf multipurpose bamboo display rack for kitchen, books, or plants. Requires standalone product photo.

#### [FC-CL-064] Bamboo Mudda Stool (Green & Yellow Weave - 16")
- **Hindi Title:** बैम्बू मुड्ढा स्टूल (हरा व पीला - 16 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 16 in, Width: 15 in
- **Material:** Sarkanda Reed & Bamboo, Nylon Cord
- **Color / Finish:** Green, Yellow & Natural Reed
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** 16-inch height rustic mudda stool with bright neon green and sunshine yellow braided rope seat.

#### [FC-CL-065] Bamboo Mudda Stool (Black & Natural - 12.5")
- **Hindi Title:** बैम्बू मुड्ढा स्टूल (काला व प्राकृतिक - 12.5 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 12.5 in, Width: 12.5 in
- **Material:** Natural Reed & Bamboo, Cotton Cord
- **Color / Finish:** Natural Beige with Black Quarter Weave
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.11 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Compact 12.5-inch low-profile mudda stool featuring subtle black spiral quadrant threading.

#### [FC-CL-066] Bamboo Mudda Stool (Red & Yellow - 12")
- **Hindi Title:** बैम्बू मुड्ढा स्टूल (लाल व पीला - 12 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 12 in, Width: 14 in
- **Material:** Natural Reed & Bamboo
- **Color / Finish:** Red & Yellow Checked Top
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM (2).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Broad 14-inch diameter low mudda stool with vibrant red-yellow checked crown weave.

#### [FC-CL-069] Bamboo Mudda Stool (Blue & Red Weave - 14")
- **Hindi Title:** बैम्बू मुड्ढा स्टूल (नीला व लाल - 14 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 14 in, Width: 14 in
- **Material:** Bamboo & Braided Cord
- **Color / Finish:** Blue & Red Contrast Weave
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** 14-inch cylindrical mudda stool wrapped in cobalt blue and crimson braided rope pattern.

#### [FC-CL-071] Bamboo Mudda Stool (Black & Red - Low 10")
- **Hindi Title:** बैम्बू मुड्ढा स्टूल (काला व लाल - 10 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 10 in, Width: 12.5 in
- **Material:** Sarkanda Cane & Braided Cord
- **Color / Finish:** Black, Red & Yellow Accent
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Low floor-height 10-inch mudda pouf stool suited for living room floor seating or puja rooms.

#### [FC-CL-075] Sarkanda Mudda Stool (Natural Rope - Large 15.5")
- **Hindi Title:** सरकंडा मुड्ढा स्टूल (प्राकृतिक रस्सी - बड़ा 15.5 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 15.5 in, Width: 15.5 in
- **Material:** Natural Sarkanda Reed & Sann Rope
- **Color / Finish:** Pure Natural Golden Jute/Sarkanda
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.18 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** 100% natural unbleached Sarkanda mudda stool tied with thick organic jute rope cords in traditional North Indian village style.

#### [FC-CL-080] Sarkanda Mudda Stool (Natural Rope - Medium 12.5")
- **Hindi Title:** सरकंडा मुड्ढा स्टूल (प्राकृतिक रस्सी - मध्यम 12.5 इंच)
- **Category / Subcategory:** Furniture & Seating / Mudda & Cane Stools
- **Dimensions:** Height: 12.5 in, Width: 12.5 in
- **Material:** Natural Sarkanda Reed & Sann Rope
- **Color / Finish:** Natural Sarkanda Beige
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.24 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Medium-height pure natural reed mudda stool with hourglass cinched center and rustic rope seat.

### Category: Lighting & Lamps (8 Items)

#### [FC-CL-004] Bubble Fish Tower Lamp
- **Hindi Title:** बबल फिश टावर लैंप (कलर चेंजिंग एलईडी)
- **Category / Subcategory:** Lighting & Lamps / Ambient & Specialty Lighting
- **Dimensions:** Height: 19 in, Width: 5 in
- **Material:** Plastic, Acrylic & LED
- **Color / Finish:** Multicolour Changing LED with Silver Base
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.20 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.53 PM (1).jpeg`
- **Description & Features:** Sensory water bubble cylinder with artificial floating fish and continuous LED color-cycling effect, popular for bedrooms and reception desks.

#### [FC-CL-014] Handwoven Bamboo Hanging Lamp
- **Hindi Title:** हैंडवोवन बैम्बू हैंगिंग लैंप
- **Category / Subcategory:** Lighting & Lamps / Bamboo Pendants & Hanging Lamps
- **Dimensions:** Height: 8.5 in, Width: 6.5 in
- **Material:** Natural Bamboo
- **Color / Finish:** Natural Bamboo Finish
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.22 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.04 PM (3).jpeg`
- **Description & Features:** Eco-friendly natural bamboo open-mesh weave pendant light shade that casts warm ambient diamond shadows when illuminated.

#### [FC-CL-016] Bamboo Woven Table Lamp
- **Hindi Title:** बैम्बू वोवन टेबल लैंप
- **Category / Subcategory:** Lighting & Lamps / Woven Table Lamps
- **Dimensions:** Height: 9 in, Width: 12.5 in
- **Material:** Natural Bamboo
- **Color / Finish:** Natural Wood Finish
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.21 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.05 PM.jpeg`
- **Description & Features:** Bowl-shaped woven bamboo bedside lamp with internal frosted shade providing soft ambient illumination for modern living spaces.

#### [FC-CL-017] Handwoven Bamboo Hanging Lamp Shade (Wide Drum)
- **Hindi Title:** हैंडवोवन बैम्बू हैंगिंग लैंप शेड (ड्रम)
- **Category / Subcategory:** Lighting & Lamps / Bamboo Pendants & Hanging Lamps
- **Dimensions:** Height: 8 in, Width: 16 in
- **Material:** Natural Bamboo
- **Color / Finish:** Natural Beige
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.25 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.06 PM (1).jpeg`
- **Description & Features:** Wide drum-shaped bamboo lattice hanging lampshade suited for dining tables, cafes, balconies, and ethnic interiors.

#### [FC-CL-020] Handwoven Bamboo Lamp (Table / Pendant - Green & Natural)
- **Hindi Title:** हैंडवोवन बैम्बू लैंप (टेबल / पेंडेंट - हरा व प्राकृतिक)
- **Category / Subcategory:** Lighting & Lamps / Woven Table Lamps
- **Dimensions:** Height: 6 in, Width: 8.5 in
- **Material:** Natural Bamboo
- **Color / Finish:** Natural Bamboo & Green Accent
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.12 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.07 PM.jpeg`
- **Description & Features:** Dual-use compact woven bamboo lantern suitable as both an accent tabletop lamp and a suspended hanging pendant.

#### [FC-CL-022] Handwoven Cane Table Lamp / Vase Stand
- **Hindi Title:** हैंडवोवन केन टेबल लैंप / फूलदान स्टैंड
- **Category / Subcategory:** Lighting & Lamps / Woven Table Lamps
- **Dimensions:** Height: 13 in, Width: 12 in
- **Material:** Natural Cane / Rattan & Bamboo
- **Color / Finish:** Natural Beige
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.08 PM (2).jpeg`
- **Description & Features:** Hourglass shaped woven rattan stool/stand designed to serve as an ambient lamp base, side stool, or decorative plant pedestal.

#### [FC-CL-043] Decorative Ceramic Body Lantern Lamp (Small - 7")
- **Hindi Title:** डेकोरेटिव लालटेन लैंप (छोटा - 7 इंच)
- **Category / Subcategory:** Lighting & Lamps / Ceramic & Metal Lanterns
- **Dimensions:** Height: 7 in, Width: 4.5 in
- **Material:** Hand-Painted Ceramic Body, Sturdy Metal Frame
- **Color / Finish:** Multicolour Mosaic Floral Ceramic with Black Metal Cap
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.00 PM (1).jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.49.03 PM (1).jpeg`
- **Description & Features:** Vintage kerosene hurricane-style electric lantern with handpainted mosaic ceramic globe, wooden base, and top carry bail.

#### [FC-CL-044] Decorative Ceramic Body Lantern Lamp (Large - 13")
- **Hindi Title:** डेकोरेटिव लालटेन लैंप (बड़ा - 13 इंच)
- **Category / Subcategory:** Lighting & Lamps / Ceramic & Metal Lanterns
- **Dimensions:** Height: 13 in, Width: 5.5 in
- **Material:** Hand-Painted Ceramic Body, Sturdy Metal Frame
- **Color / Finish:** Multicolour Mosaic Floral Ceramic with Black Metal Cap
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.01 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.49.03 PM.jpeg`
- **Description & Features:** Tall 13-inch vintage hurricane electric lantern featuring hand-glazed Rajasthani ceramic reservoir and arched iron protective cage.

### Category: Showpieces & Sculptures (29 Items)

#### [FC-CL-001] Abstract Face Sculpture Set (Set of 3)
- **Hindi Title:** एब्स्ट्रैक्ट फेस स्कल्पचर सेट (3 का सेट)
- **Category / Subcategory:** Showpieces & Sculptures / Modern Abstract Art
- **Dimensions:** Height: 11 in (each approx), Width: 5.5 in (base)
- **Material:** Premium Resin
- **Color / Finish:** Antique Gold & Black Finish
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.50 PM (1).jpeg`
- **Description & Features:** Set of 3 artistic modern abstract human face sculptures with finger-on-lips and expressive contemplative poses, ideal for office and living room decor.

#### [FC-CL-002] Antique Metal Turtle Showpiece
- **Hindi Title:** एंटीक मेटल कछुआ शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 2 in, Width: 6 in
- **Material:** Metal (Iron / Brass Alloy)
- **Color / Finish:** Antique Brass Finish
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.20 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.51 PM (2).jpeg`
- **Description & Features:** Solid metal turtle (kachhua) showpiece with detailed carapace engraving, symbolizing longevity and Vastu harmony.

#### [FC-CL-003] Divine Musician Goddess Set (Set of 2)
- **Hindi Title:** डिवाइन म्यूजिशियन गॉडेस सेट (2 का सेट)
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 12.5 in, Width: 6 in (each)
- **Material:** Polyresin
- **Color / Finish:** Black with Multicolour Polish & Intricate Detailing
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.10 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.51 PM.jpeg`
- **Description & Features:** Handcrafted celestial musician pair playing veena and traditional Indian instruments, symbolizing wisdom, creativity, and harmony.

#### [FC-CL-005] Crystal Stone Money Tree with Lord Ganesha
- **Hindi Title:** क्रिस्टल स्टोन मनी ट्री विथ गणेश जी
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 9 in, Width: 7 in
- **Material:** Polyresin, Natural Crystal Stones, Copper Wire
- **Color / Finish:** Golden Base with Multicolour Natural Crystals
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.26 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.54 PM (1).jpeg`
- **Description & Features:** Feng Shui & Vastu gemstone money tree featuring natural healing stones on copper wire branches above a seated golden Lord Ganesha.

#### [FC-CL-006] Abstract Thinking Men Sculpture Set (Set of 3)
- **Hindi Title:** एब्स्ट्रैक्ट थिंकिंग मेन स्कल्पचर सेट (3 का सेट)
- **Category / Subcategory:** Showpieces & Sculptures / Modern Abstract Art
- **Dimensions:** Height: 9 in, Width: 4.5 in (each)
- **Material:** Polyresin
- **Color / Finish:** Black & Copper Dual Tone
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.11 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.55 PM (2).jpeg`
- **Description & Features:** Set of three modern geometric thinking men figures symbolizing mind, silence, and reflection on sturdy pedestal blocks.

#### [FC-CL-008] Handcrafted Metal Krishna Flute Figurine
- **Hindi Title:** हैंडक्राफ्टेड मेटल कृष्णा बांसुरी शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 8 in, Width: 8 in
- **Material:** Metal (Iron)
- **Color / Finish:** Red, Gold & Multicolour Handpainted
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.58 PM (1).jpeg`
- **Description & Features:** Contemporary metal art rendition of Lord Krishna in a reclining curve playing flute, adorned with vibrant Rajasthani enameled attire.

#### [FC-CL-011] Handcrafted Metal Art Figurine (Acrobat on Unicycle)
- **Hindi Title:** हैंडक्राफ्टेड मेटल आर्ट कलाबाज़ (यूनिसाइकिल विथ छतरी)
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 16.5 in, Width: 8 in
- **Material:** Metal (Iron)
- **Color / Finish:** Antique Golden & Silver Handpainted
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.25 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.02 PM.jpeg`
- **Description & Features:** Artisan kinetic balance figurine depicting a circus acrobat balancing a parasol atop a tall unicycle frame.

#### [FC-CL-013] Handcrafted Metal Musician Figurine (Sitting with Flute)
- **Hindi Title:** हैंडक्राफ्टेड मेटल म्यूजिशियन मूर्ति (बांसुरी वादक)
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 8.5 in, Width: 5 in
- **Material:** Metal (Iron)
- **Color / Finish:** Multicolour Handpainted (Red, Yellow, Blue Turban)
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.25 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.04 PM (1).jpeg`
- **Description & Features:** Cross-legged Rajasthani folk musician playing flute, wearing an ornate folded turban and traditional flared dhoti pants.

#### [FC-CL-027] Royal Horse Showpiece (Black & Antique Gold)
- **Hindi Title:** रॉयल हॉर्स शोपीस (काला व एंटीक गोल्ड)
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 12 in, Width: 13 in
- **Material:** Polyresin
- **Color / Finish:** Black & Antique Gold Finish
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.23 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.11 PM (1).jpeg`
- **Description & Features:** Majestic standing stallion with ceremonial royal saddle drapery, symbolizing strength, leadership, and positive forward momentum.

#### [FC-CL-030] Krishna Musician Divine Couple Showpiece (Set of 2)
- **Hindi Title:** कृष्णा म्यूजिशियन डिवाइन कपल शोपीस (2 का सेट)
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 15.5 in, Width: 7 in (each)
- **Material:** Polyresin
- **Color / Finish:** Black Base with Multicolour Painting
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.12 PM (1).jpeg`
- **Description & Features:** Twin devotional figurines of Radha and Krishna playing flute and cymbals in graceful tribhanga postures with detailed stone embellishments.

#### [FC-CL-031] Lucky Lady Elephant Showpiece
- **Hindi Title:** लकी लेडी एलीफेंट शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 11 in, Width: 14 in
- **Material:** Polyresin
- **Color / Finish:** Antique Gold & Black
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.13 PM (1).jpeg`
- **Description & Features:** Large regal elephant statue sculpted entirely out of interlocking apsara/dancing lady figures, representing fortune and heritage craftsmanship.

#### [FC-CL-032] Royal Decorative Horse Showpiece (Maroon & Antique Gold)
- **Hindi Title:** रॉयल डेकोरेटिव हॉर्स शोपीस (मैरून व एंटीक गोल्ड)
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 12 in, Width: 13 in
- **Material:** Polyresin
- **Color / Finish:** Maroon, Antique Gold & Black
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.23 PM (1).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.13 PM.jpeg`
- **Description & Features:** Regal horse figurine in rich deep maroon gloss with antique gold filigree harness and blanket on a black rectangular pedestal.

#### [FC-CL-033] 7 Running Horses Showpiece
- **Hindi Title:** 7 रनिंग हॉर्सेज शोपीस (सात दौड़ते घोड़े)
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 10 in, Width: 20 in
- **Material:** Polyresin
- **Color / Finish:** Black & Gold Finish
- **Matching Status:** Matched Pair (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM.jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.49.14 PM (2).jpeg`
- **Description & Features:** Vastu auspicious 7 galloping horses mounted on a natural rocky crag base, symbolizing rapid progress, career success, and vitality.

#### [FC-CL-035] Decorative All India Money Bank (Owl Motifs)
- **Hindi Title:** डेकोरेटिव ऑल इंडिया मनी बैंक
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 12 in, Width: 10 in
- **Material:** Metal (Iron)
- **Color / Finish:** Multicolour Handpainted (Blue, Orange, Red)
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.55 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.50 PM.jpeg`
- **Description & Features:** Traditional handpainted metal coin bank shaped as an owl with lock & key slot, doubling as a vibrant folk art showpiece.

#### [FC-CL-036] Ganesh Ji on Om / Anchor Base Showpiece
- **Hindi Title:** गणेश जी डेकोरेटिव शोपीस (ॐ / एंकर बेस)
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 6.5 in, Width: 5.5 in
- **Material:** Metal (Brass Finish)
- **Color / Finish:** Antique Golden Polish
- **Matching Status:** Matched Pair (Cross-Batch) (batch-2 / batch-1)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (2).jpeg`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.54 PM (2).jpeg`
- **Description & Features:** Lord Ganesha idol seated within an auspicious stylized Om / Anchor emblem on an ornate tiered pedestal.

#### [FC-CL-041] Decorative Flamingo Pair Showpiece
- **Hindi Title:** डेकोरेटिव फ्लेमिंगो पेयर शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 28 in, Width: 13 in
- **Material:** Metal (Iron / Aluminium)
- **Color / Finish:** Golden Antique Polish
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.57 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.48.57 PM.jpeg`
- **Description & Features:** Tall slender pair of standing flamingos with perforated filigree body detailing on disc bases, popular for living room focal points.

#### [FC-CL-046] 7 Chakra Gemstone Wishing Tree
- **Hindi Title:** 7 चक्रा जेमस्टोन ट्री (शुभ कामना वृक्ष)
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 10 in, Width: 5 in
- **Material:** 7 Natural Healing Gemstones, Wire Trunk, Wooden Base
- **Color / Finish:** Multicolour (Amethyst, Lapis, Carnelian, Jasper, etc.)
- **Matching Status:** Matched Pair (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.03 PM.jpeg`
- **Description Sheet:** `batch-2/WhatsApp Image 2026-11-27 at 12.49.16 PM (1).jpeg`
- **Description & Features:** Holistic Vastu/Reiki tree featuring branches of 7 authentic natural gemstones for balance, harmony, and positive energy flow.

#### [FC-CL-060] Ganesha Money Tree with Evil Eye Flowers
- **Hindi Title:** गणेशा मनी ट्री विथ ईविल आई फ्लावर्स
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 10 in, Width: 8 in
- **Material:** Polyresin & Crystal Wire
- **Color / Finish:** Golden Trunk with Blue & Green Evil Eye Petals
- **Matching Status:** Info Sheet Only (Missing Photo) (batch-1)
- **Primary Photo:** `N/A (Missing Standalone Photograph)`
- **Description Sheet:** `batch-1/WhatsApp Image 2026-11-27 at 12.48.57 PM (1).jpeg`
- **Description & Features:** Auspicious Vastu tree with protective nazar/evil eye floral glass beads above Lord Ganesha. Requires standalone product photo.

#### [FC-CL-062] Handcrafted Rajasthani Folk Lady with Flower
- **Hindi Title:** हैंडक्राफ्टेड राजस्थानी लोक महिला शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 13.5 in, Width: 9 in
- **Material:** Handpainted Metal (Iron)
- **Color / Finish:** Yellow, Green & Multicolour Enamel
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.07 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Slender wrought-iron village belle figurine in flared skirt holding an auspicious flower stem.

#### [FC-CL-063] Trio of Rajasthani Folk Musicians (Set of 3)
- **Hindi Title:** राजस्थानी लोक संगीतकार तिकड़ी (3 का सेट)
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 13.5 in, Width: 5 in (each)
- **Material:** Handpainted Metal
- **Color / Finish:** Green, Cyan, Magenta & Gold Turbans
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.08 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Set of three standing Rajasthani folk bards playing traditional dhol, dafli, and cymbals.

#### [FC-CL-067] African Tribal Lady Bust Sculpture Pair
- **Hindi Title:** अफ्रीकन ट्राइबल लेडी बस्ट मूर्ति जोड़ी
- **Category / Subcategory:** Showpieces & Sculptures / Modern Abstract Art
- **Dimensions:** Height: 12.5 in, Width: 13.5 in (pair span)
- **Material:** Resin
- **Color / Finish:** Matte Black Skin with Gold Floral Turban & Jewel Necklaces
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.13 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Pair of serene African queen profile busts with voluminous sculpted floral head wraps and beaded chokers.

#### [FC-CL-070] Vintage Mini Metal Motorcycle Figurine
- **Hindi Title:** विंटेज मिनी मेटल मोटरसाइकिल शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Modern Abstract Art
- **Dimensions:** Height: 3 in, Width: 6.5 in
- **Material:** Metal / Iron
- **Color / Finish:** Antique Copper Finish
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.15 PM (2).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Pocket scale scrap-art bobber motorcycle figurine for office desks and bookshelves.

#### [FC-CL-072] Handcrafted Metal Angel Figurine with Folded Hands
- **Hindi Title:** हैंडक्राफ्टेड मेटल परी / स्वागत मूर्ति
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 14 in, Width: 7 in
- **Material:** Perforated Metal (Iron)
- **Color / Finish:** Antique Gold & Dark Patina
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.16 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Perforated sheet-metal winged angel in namaste / greeting posture with perforated bell skirt.

#### [FC-CL-073] Set of 3 Standing Rajasthani Folk Musicians on Chowki
- **Hindi Title:** राजस्थानी लोक संगीतकार सेट (3 का सेट स्टैंडिंग)
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 14.5 in, Width: 6 in (each)
- **Material:** Handpainted Metal
- **Color / Finish:** Red, Yellow & Green Turbans with Traditional Dhotis
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.17 PM (2).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Tall trio of folk troubadours playing shehnai, dhol, and kartal on a glass ledge or chowki.

#### [FC-CL-074] Rajasthani Folk Musician on Low Chowki Stool
- **Hindi Title:** राजस्थानी लोक संगीतकार चौकी पर
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 9.5 in, Width: 7.5 in
- **Material:** Handpainted Metal & Fabric/Wood Chowki
- **Color / Finish:** Multicolour with Red Turban
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.18 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Seated metal folk musician figurine resting cross-legged on a traditional miniature square chowki.

#### [FC-CL-076] Handcrafted Metal Folk Acrobat with Stick
- **Hindi Title:** हैंडक्राफ्टेड मेटल कलाबाज़ शोपीस
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 12.5 in, Width: 7.5 in
- **Material:** Metal (Iron)
- **Color / Finish:** Yellow Patterned Kurta with Red Turban
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.19 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Dynamic village acrobat performer figurine holding a balance pole on a circular black wooden mount.

#### [FC-CL-079] Rajasthani Folk Woman with Diya in Decorative Arch Frame
- **Hindi Title:** राजस्थानी महिला दीया सहित (मेहराब फ्रेम)
- **Category / Subcategory:** Showpieces & Sculptures / Folk & Heritage Sculptures
- **Dimensions:** Height: 10.5 in, Width: 9.5 in
- **Material:** Metal & Handpainted Wooden Arch Frame
- **Color / Finish:** Multicolour Red, Green, Blue on Gold Frame
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.22 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Seated Rajasthani woman holding a brass diya saucer, suspended within a wooden temple jharokha arch frame.

#### [FC-CL-082] Golden Deer / Reindeer Showpiece Pair
- **Hindi Title:** गोल्डन डियर / हिरण शोपीस जोड़ी (34 इंच)
- **Category / Subcategory:** Showpieces & Sculptures / Animal & Nature Figurines
- **Dimensions:** Height: 34 in, Width: 13 in (pair span)
- **Material:** Cast Metal
- **Color / Finish:** Antique Textured Gold
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.44.56 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Impressive 34-inch tall pair of standing stags with branching antlers and textured golden bodies on round iron footings.

#### [FC-CL-084] Silver Carved Shankh (Conch Shell) on Tripod Stand
- **Hindi Title:** सिल्वर नक्काशीदार शंख (त्रिपाद स्टैंड सहित)
- **Category / Subcategory:** Showpieces & Sculptures / Spiritual & Divine Statues
- **Dimensions:** Height: 4 in, Width: 8 in
- **Material:** Metal Alloy with Silver Polish
- **Color / Finish:** Antique Silver
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-2)
- **Primary Photo:** `batch-2/WhatsApp Image 2026-11-27 at 12.45.04 PM.jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Intricately embossed sacred conch shell (Dakshinavarti Shankh) featuring Ganesha and floral carvings resting on a carved tripod base.

### Category: Wall Decor & Art (1 Items)

#### [FC-CL-081] Krishna Face Wall Hanging with Flute
- **Hindi Title:** कृष्णा मुखौटा वॉल हैंगिंग (बांसुरी सहित)
- **Category / Subcategory:** Wall Decor & Art / Wall Panels & Hangings
- **Dimensions:** Height: 15 in, Width: 15 in
- **Material:** Metal (Iron / Brass Alloy)
- **Color / Finish:** Antique Copper & Multicolour Enamel
- **Matching Status:** Photo Only (Missing Info Sheet) (batch-1)
- **Primary Photo:** `batch-1/WhatsApp Image 2026-11-27 at 12.45.26 PM (1).jpeg`
- **Description Sheet:** `N/A (Missing Information Sheet)`
- **Description & Features:** Circular brass-finish halo frame enclosing Lord Krishna's serene face with peacock feather crown and hands playing a horizontal flute.
