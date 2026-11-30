#!/bin/bash
# Retry pass: fetch missing floral images, fall back to weserv proxy on 429, validate JPEG bytes.
# Images are sourced from Wikimedia Commons (CC BY / CC BY-SA / public domain).
# Run only when you need to (re)download the bundled demo images in public/images.
set -u
cd "$(dirname "$0")/.."
mkdir -p public/images
cd public/images

base="https://upload.wikimedia.org"

dl() {
  local name="$1" path="$2"
  if [ -s "$name" ]; then
    if head -c 3 "$name" | od -An -tx1 | grep -qi "ff d8 ff"; then echo "HAVE $name"; return; fi
  fi
  local i=0 code=0
  for i in 1 2 3; do
    code=$(curl -fsSL --max-time 45 -o "$name" -w "%{http_code}" "$base$path" 2>/dev/null || echo "429")
    if [ "$code" = "200" ] && head -c 3 "$name" | od -An -tx1 | grep -qi "ff d8 ff"; then echo "OK  $name"; return; fi
    sleep 6
  done
  # fallback: weserv proxy
  local proxied="https://images.weserv.nl/?url=upload.wikimedia.org${path}&w=1280&q=82"
  curl -fsSL --max-time 60 -o "$name" "$proxied" >/dev/null 2>&1
  if head -c 3 "$name" | od -An -tx1 | grep -qi "ff d8 ff"; then echo "OK* $name (proxy)"; else echo "FAIL $name"; rm -f "$name"; fi
  sleep 2
}

dl tulips-01.jpg          "/wikipedia/commons/thumb/b/b6/Bunch_tulip_Paris_2011.jpg/1280px-Bunch_tulip_Paris_2011.jpg"
dl roses-red-02.jpg       "/wikipedia/commons/thumb/b/b1/Bouquet_of_Red_Roses.jpg/1280px-Bouquet_of_Red_Roses.jpg"
dl roses-red-03.jpg       "/wikipedia/commons/thumb/c/ca/Red_roses_from_bouquet.jpg/1280px-Red_roses_from_bouquet.jpg"
dl bridal-white-01.jpg    "/wikipedia/commons/0/06/Wedding_bouquet_white_roses.jpg"
dl bridal-white-02.jpg    "/wikipedia/commons/7/75/Bridal_bouquet_white_pink_rose_stephanotis.jpg"
dl peony-01.jpg           "/wikipedia/commons/thumb/b/b2/Pink_Peony_Flower.jpg/1280px-Pink_Peony_Flower.jpg"
dl peony-table-01.jpg     "/wikipedia/commons/thumb/f/f5/Peony_and_wildflowers%2C_Ehrenbach%2C_on_table.jpg/1280px-Peony_and_wildflowers%2C_Ehrenbach%2C_on_table.jpg"
dl orchid-white-01.jpg    "/wikipedia/commons/thumb/2/26/Phalaenopsis_white_cultivar_2.jpg/1280px-Phalaenopsis_white_cultivar_2.jpg"
dl orchid-pot-01.jpg      "/wikipedia/commons/thumb/1/11/Pink_orchid_in_a_white_pot.jpg/1280px-Pink_orchid_in_a_white_pot.jpg"
dl dried-01.jpg           "/wikipedia/commons/thumb/0/06/Dried_flower_bouquets_%287566089788%29.jpg/1280px-Dried_flower_bouquets_%287566089788%29.jpg"
dl dried-02.jpg           "/wikipedia/commons/thumb/b/b6/My_bouquet..._%282949945463%29.jpg/1280px-My_bouquet..._%282949945463%29.jpg"
dl mixed-gold-01.jpg      "/wikipedia/commons/thumb/a/ab/DFC_0794_Bright_bouquet_of_pink_roses_and_a_cheerful_sunflower_arranged_with_greenery_on_a_golden_surface.jpg/1280px-DFC_0794_Bright_bouquet_of_pink_roses_and_a_cheerful_sunflower_arranged_with_greenery_on_a_golden_surface.jpg"
dl hydrangea-01.jpg       "/wikipedia/commons/thumb/b/bb/Rose_hydrangea_calla_wedding_bouquet.jpg/1280px-Rose_hydrangea_calla_wedding_bouquet.jpg"
dl hydrangea-02.jpg       "/wikipedia/commons/thumb/8/8d/Vase_of_bigleaf_hydrangeas_%28Hydrangea_macrophylla%29%28PPL3-Altered%29_julesvernex2.jpg/1280px-Vase_of_bigleaf_hydrangeas_%28Hydrangea_macrophylla%29%28PPL3-Altered%29_julesvernex2.jpg"
dl hydrangea-03.jpg       "/wikipedia/commons/thumb/5/5a/Hydrangea_bouquet_%289580026536%29.jpg/1280px-Hydrangea_bouquet_%289580026536%29.jpg"
dl rose-white-01.jpg      "/wikipedia/commons/thumb/6/67/White_rose_close_up_-_AKA_Neomi_EP.jpg/1280px-White_rose_close_up_-_AKA_Neomi_EP.jpg"
dl pastel-vase-01.jpg     "/wikipedia/commons/thumb/f/f0/Pastel_artificial_flower_bouquet_in_white_vase.jpg/1280px-Pastel_artificial_flower_bouquet_in_white_vase.jpg"
dl rose-bouquet-01.jpg    "/wikipedia/commons/thumb/6/68/ROSE_BOUQUET.jpg/1280px-ROSE_BOUQUET.jpg"
dl magenta-01.jpg         "/wikipedia/commons/thumb/c/c7/Magenta_wedding_bouquets.JPG/1280px-Magenta_wedding_bouquets.JPG"
dl lilacs-01.jpg          "/wikipedia/commons/thumb/8/81/Bunch_of_lilacs.jpg/1280px-Bunch_of_lilacs.jpg"
dl carnation-01.jpg       "/wikipedia/commons/thumb/4/4c/Bouquet_of_Roses_%283701147946%29.jpg/1280px-Bouquet_of_Roses_%283701147946%29.jpg"
dl roses-double-01.jpg    "/wikipedia/commons/thumb/0/00/Bouquet_de_roses_roses.jpg/1280px-Bouquet_de_roses_roses.jpg"
