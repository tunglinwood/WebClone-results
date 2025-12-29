#!/usr/bin/env bash
set -euo pipefail

# -------- config --------
CMD="goclone"
LOG_DIR="./logs"
URL_FILE="./urls.txt"
# ------------------------

mkdir -p "$LOG_DIR"

echo "[INFO] Writing URL list to $URL_FILE"

cat > "$URL_FILE" << 'EOF'
www.amazon.com
www.taobao.com
www.jd.com
www.tmall.com
www.ebay.com
www.walmart.com
www.target.com
www.costco.com
www.bestbuy.com
www.vip.com
www.suning.com
www.dangdang.com
www.ikea.com
www.wayfair.com
www.homedepot.com
www.lowes.com
www.zara.com
www.uniqlo.com
www.hm.com
www.gap.com
www.nike.com
www.adidas.com
www.shein.com
www.asos.com
www.farfetch.com
www.lululemon.com
www.sephora.com
www.ulta.com
www.macys.com
www.nordstrom.com
www.bloomingdales.com
www.saksfifthavenue.com
www.neimanmarcus.com
www.apple.com
www.samsung.com
www.microsoft.com
www.sony.com
www.dell.com
www.hp.com
www.lenovo.com
www.newegg.com
www.bhphotovideo.com
www.booking.com
www.airbnb.com
www.trip.com
www.ctrip.com
www.agoda.com
www.expedia.com
www.skyscanner.net
www.qunar.com
www.tuniu.com
www.marriott.com
www.hilton.com
www.hyatt.com
www.ihg.com
www.accor.com
www.netflix.com
www.spotify.com
www.disneyplus.com
www.bilibili.com
www.iqiyi.com
www.youku.com
www.mgtv.com
www.steamcommunity.com
www.epicgames.com
www.ubereats.com
www.doordash.com
www.grubhub.com
www.instacart.com
www.dominos.com
www.pizzahut.com
www.mcdonalds.com
www.starbucks.com
www.kfc.com.cn
www.tesla.com
www.toyota.com
www.ford.com
www.bmw.com
www.mercedes-benz.com
www.audi.com
www.honda.com
www.chevrolet.com
www.staples.com
www.officedepot.com
www.watsons.com.cn
www.boots.com
www.iherb.com
www.lookfantastic.com
www.muji.com
www.etsy.com
www.aliexpress.com
www.rakuten.com
www.overstock.com
www.groupon.com
www.ticketmaster.com
www.stubhub.com
www.damai.cn
www.maoyan.com
www.coursera.org
www.udemy.com
www.edx.org
www.audible.com
www.kindle.com
www.kobo.com
www.barnesandnoble.com
www.bookdepository.com
www.abercrombie.com
www.hollisterco.com
www.urbanoutfitters.com
www.anthropologie.com
www.freepeople.com
www.jcrew.com
www.bananarepublic.com
www.oldnavy.com
www.ralphlauren.com
www.tommy.com
www.calvinklein.com
www.levis.com
www.gucci.com
www.louisvuitton.com
www.hermes.com
www.chanel.com
www.dior.com
www.prada.com
www.burberry.com
www.cartier.com
www.tiffany.com
www.bulgari.com
www.rolex.com
www.omega.com
www.swatch.com
www.casio.com
www.canon.com
www.nikon.com
www.fujifilm.com
www.gopro.com
www.dji.com
www.bose.com
www.sonos.com
www.jbl.com
www.sennheiser.com
www.logitech.com
www.razer.com
www.corsair.com
www.nvidia.com
www.amd.com
www.intel.com
www.asus.com
www.acer.com
www.msi.com
www.gigabyte.com
www.chewy.com
www.petco.com
www.petsmart.com
www.bathandbodyworks.com
www.thebodyshop.com
www.lush.com
www.kiehls.com
www.clinique.com
www.esteelauder.com
www.lancome.com
www.sk-ii.com
www.shiseido.com
www.yamibuy.com
www.weee.com
www.freshgogo.com
EOF

echo "[INFO] Starting batch goclone..."

while read -r url; do
  [[ -z "$url" ]] && continue

  safe_name=$(echo "$url" | tr '/:' '__')
  log_file="$LOG_DIR/${safe_name}.log"

  echo "[INFO] Cloning $url"
  if $CMD "$url" > "$log_file" 2>&1; then
    echo "[OK] $url"
  else
    echo "[FAIL] $url (see $log_file)"
  fi
done < "$URL_FILE"

echo "[DONE] All cloning tasks finished."

