#!/usr/bin/env bash
# ============================================
# download-images.sh
# Pulls every stock photo into public/images/.
# Run once, locally (needs internet):  bash download-images.sh
#
# It VERIFIES each URL before saving and reports any that fail,
# so you know exactly which to replace. Re-run anytime — it
# overwrites, so swapping a URL in src/data/images.js and
# re-running updates just that image.
# ============================================
set -u
mkdir -p public/images

# name|url  — kept in sync with src/data/images.js
PARAMS="?q=80&w=800&auto=format&fit=crop"
B="https://images.unsplash.com/"

declare -A IMG=(
  ["sweet-potato-matcha"]="${B}photo-1536256263959-770b48d82b0a${PARAMS}"
  ["peach-blossom-lemonade"]="${B}photo-1497534547324-0ebb3f052e88${PARAMS}"
  ["strawberry-cloud-sip"]="${B}photo-1638176066666-ffb2f013c7dd${PARAMS}"
  ["blueberry-moon-milk"]="${B}photo-1626078299034-94f5f5e7c8d4${PARAMS}"
  ["sparkling-lychee-zen"]="${B}photo-1497534446932-c925b458314a${PARAMS}"
  ["velvet-spice-cloud"]="${B}photo-1578374173705-969cbe6f2d6b${PARAMS}"
  ["hero-bottle"]="${B}photo-1556679343-c7306c1976bc${PARAMS}"
  ["rose-milk-tea"]="${B}photo-1561336313-0bd5e0b27ec8${PARAMS}"
  ["honey-jasmine"]="${B}photo-1597481499750-3e6b22637e12${PARAMS}"
  ["peach-lemonade-fridge"]="${B}photo-1437418747212-8d9709afab22${PARAMS}"
  ["earl-grey-cold-brew"]="${B}photo-1499638673689-79a0b5115d87${PARAMS}"
  ["hibiscus-cooler"]="${B}photo-1499961524705-3b8e5b8b1e3c${PARAMS}"
  ["matcha-feature"]="${B}photo-1515823662972-da6a2e4d3002${PARAMS}"
  ["pantry-case"]="${B}photo-1591197172062-c718f82aba20${PARAMS}"
  ["pantry-straws"]="${B}photo-1572297870735-d3c0f3f0e7e7${PARAMS}"
)

FAILED=()
OK=0
for name in "${!IMG[@]}"; do
  url="${IMG[$name]}"
  code=$(curl -s -o "public/images/${name}.jpg" -w "%{http_code}" "$url")
  if [ "$code" = "200" ] && [ -s "public/images/${name}.jpg" ]; then
    echo "  ✓ ${name}.jpg"
    OK=$((OK+1))
  else
    echo "  ✗ ${name}.jpg  (HTTP ${code})"
    rm -f "public/images/${name}.jpg"
    FAILED+=("$name")
  fi
done

echo ""
echo "Downloaded ${OK}/${#IMG[@]} images into public/images/"
if [ ${#FAILED[@]} -gt 0 ]; then
  echo ""
  echo "⚠ These failed — open the photoUrl in src/data/images.js for each,"
  echo "  click Download on Unsplash, save as public/images/<name>.jpg,"
  echo "  OR find a replacement and update both images.js and this script:"
  for f in "${FAILED[@]}"; do echo "    - ${f}"; done
fi