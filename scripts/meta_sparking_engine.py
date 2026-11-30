#!/usr/bin/env python3
"""
SOMA·38 (सोम·३८) — Meta Ads Micro-Budget Profile Sparking Engine
===============================================================
Deploys and manages high-efficiency micro-budget profile sparking (₹350/day / ~$4.20)
on Instagram Reels & Stories across India's top metros to overcome the 150° Aversion
and seed qualified traffic into the SOMA·38 funnel.

Target Metros: Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad
Primary Objective: Profile Visits & Landing Page Views (https://soma38-india.onrender.com)
"""

import os
import sys
import json
import argparse
from pathlib import Path
from datetime import datetime, timezone

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
PUBLIC_DIR = BASE_DIR / "public"
TOKENS_PATH = DATA_DIR / "soma38_social_tokens.json"
SPEC_OUTPUT_PATH = DATA_DIR / "meta_ads_sparking_spec.json"

# Micro-Budget Campaign Configuration
DEFAULT_DAILY_BUDGET_INR = 35000  # ₹350.00 in paise (Meta uses smallest currency unit)
TARGET_METROS = [
    {"name": "Delhi NCR", "key": "1062080"},
    {"name": "Mumbai", "key": "1062086"},
    {"name": "Bengaluru", "key": "1062078"},
    {"name": "Hyderabad", "key": "1062082"},
    {"name": "Pune", "key": "1062088"},
    {"name": "Chennai", "key": "1062079"},
    {"name": "Kolkata", "key": "1062084"},
    {"name": "Ahmedabad", "key": "1062077"}
]

TOP_SPARK_CREATIVES = [
    {
        "id": "spark_flow_01_urban_burnout",
        "title": "Urban Corporate Burnout & 4 PM Dread",
        "audience": "Corporate Tech & Startup Professionals (Ages 25–38)",
        "video_asset": str(PUBLIC_DIR / "shorts" / "soma38_flow_reel_urban_burnout_3am.mp4"),
        "primary_copy": "That sudden wave of exhaustion at 4 PM isn't laziness—it's your Moon squaring institutional overwork. Reveal your true Lahiri Sidereal Kundli and the exact Bach Flower Remedy that restores your boundaries in 60 seconds.",
        "headline": "Why You're Exhausted at 4 PM (Not Laziness)",
        "cta": "LEARN_MORE",
        "destination_url": "https://soma38-india.onrender.com/?utm_source=meta_spark&utm_medium=reels&utm_campaign=burnout_3am"
    },
    {
        "id": "spark_flow_03_inlaw_boundaries",
        "title": "The Log Kya Kahenge Trap & In-Law Boundaries",
        "audience": "Young Couples & Independent Women (Ages 24–36)",
        "video_asset": str(PUBLIC_DIR / "shorts" / "soma38_flow_reel_sacred_trust_puppet_strings.mp4"),
        "primary_copy": "32/36 Gunas in your Kundli won't save a marriage where outside relatives hold the puppet strings. Break free from ancestral guilt loops without family estrangement using Walnut + Centaury Pushpa Upaya.",
        "headline": "Beyond 36 Gunas: Reclaim Your Boundary",
        "cta": "GET_OFFER",
        "destination_url": "https://soma38-india.onrender.com/?utm_source=meta_spark&utm_medium=reels&utm_campaign=inlaw_boundaries"
    },
    {
        "id": "spark_validity_01_xray_remedies",
        "title": "Astrology Without Remedies Is Just an MRI",
        "audience": "Wellness Seekers & Anti-Superstition Skeptics (Ages 26–42)",
        "video_asset": str(PUBLIC_DIR / "shorts" / "validity_series" / "validity_01_xray_not_fortune_telling_sovereign.mp4"),
        "primary_copy": "Diagnosing a planetary affliction without giving an energetic remedy is like giving an MRI scan without prescribing medicine. Stop spending ₹50,000 on unbuffered gemstones. Harley Street flower remedies meet Parashara.",
        "headline": "Real Remedies vs. ₹50,000 Gemstone Rackets",
        "cta": "LEARN_MORE",
        "destination_url": "https://soma38-india.onrender.com/?utm_source=meta_spark&utm_medium=reels&utm_campaign=xray_remedy"
    }
]


def generate_sparking_spec(daily_budget_inr=DEFAULT_DAILY_BUDGET_INR):
    """Generates the Meta Marketing API campaign spec for immediate import or API execution."""
    spec = {
        "campaign": {
            "name": f"SOMA·38_India_MicroSpark_₹{daily_budget_inr//100}/day",
            "objective": "OUTCOME_TRAFFIC",
            "status": "PAUSED",  # Starts paused for review
            "special_ad_categories": [],
            "daily_budget": daily_budget_inr,
            "currency": "INR",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        "ad_set": {
            "name": "India_Tier1_Metros_Reels_24-42",
            "optimization_goal": "LANDING_PAGE_VIEWS",
            "billing_event": "IMPRESSIONS",
            "targeting": {
                "age_min": 24,
                "age_max": 42,
                "genders": [1, 2],
                "geo_locations": {
                    "countries": ["IN"],
                    "cities": TARGET_METROS
                },
                "publisher_platforms": ["instagram"],
                "instagram_positions": ["stream", "story", "explore"]
            }
        },
        "creatives": TOP_SPARK_CREATIVES,
        "operational_notes": {
            "daily_spend_cap_inr": daily_budget_inr // 100,
            "estimated_daily_reach": "3,200 – 8,500 qualified impressions",
            "estimated_daily_profile_visits": "65 – 140 targeted visitors",
            "projected_cost_per_visit_inr": "₹2.50 – ₹5.30",
            "breakeven_target": "1 Sovereign Kundli Letter sale (₹499) per 1.4 days covers ad spend completely"
        }
    }
    return spec


def save_spec(spec):
    SPEC_OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(SPEC_OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(spec, f, indent=2, ensure_ascii=False)
    print(f"✅ Meta Ads Sparking Spec saved to: {SPEC_OUTPUT_PATH}")


def print_status():
    spec = generate_sparking_spec()
    print("=" * 70)
    print("SOMA·38 (सोम·३८) — META ADS MICRO-SPARKING CONFIGURATION")
    print("=" * 70)
    print(f"💰 Daily Budget: ₹{spec['campaign']['daily_budget']//100} INR / day (~$4.20 USD)")
    print(f"🎯 Objective: {spec['campaign']['objective']} (Landing Page Views & Profile Visits)")
    print(f"📍 Target Metros: {', '.join(m['name'] for m in TARGET_METROS)}")
    print(f"👥 Demographics: Ages 24–42, All Genders, High-intent Indian Metros")
    print(f"📱 Placements: Instagram Reels, Stories, Explore")
    print(f"\n🎬 Staged Video Creatives ({len(TOP_SPARK_CREATIVES)} slots):")
    for idx, c in enumerate(TOP_SPARK_CREATIVES, 1):
        exists = os.path.exists(c["video_asset"])
        print(f"  {idx}. [{c['id']}] {c['title']}")
        print(f"     File: {'✅ Found' if exists else '❌ Missing'} ({c['video_asset']})")
        print(f"     Destination: {c['destination_url']}")
    print(f"\n📊 Unit Economics & Projections:")
    for k, v in spec["operational_notes"].items():
        print(f"  • {k.replace('_', ' ').title()}: {v}")
    print("=" * 70)


def main():
    parser = argparse.ArgumentParser(description="SOMA·38 Meta Ads Micro-Budget Sparking Engine")
    parser.add_argument("--status", action="store_true", help="Print current sparking strategy and economics")
    parser.add_argument("--export-spec", action="store_true", help="Export campaign spec JSON")
    parser.add_argument("--budget", type=int, default=350, help="Daily budget in INR (default: 350)")
    args = parser.parse_args()

    if args.status or len(sys.argv) == 1:
        print_status()

    if args.export_spec or len(sys.argv) == 1:
        spec = generate_sparking_spec(args.budget * 100)
        save_spec(spec)


if __name__ == "__main__":
    main()
