FROM nginx:alpine

# ກັອບປີ້ໄຟລ໌ເວັບທັງໝົດໃນ repo (ເຊັ່ນ index.html) ເຂົ້າໄປໃນໂຟເດີຂອງ Nginx
COPY . /usr/share/nginx/html

# ປັບພອດຂອງ Nginx ໃຫ້ກົງກັບ PORT ທີ່ Render ກຳນົດໃຫ້ (ຄ່າເລີ່ມຕົ້ນ 10000)
CMD ["/bin/sh", "-c", "sed -i 's/listen  *80;/listen '${PORT:-10000}';/g' /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]
