FROM node:22-alpine

WORKDIR /app

# 1. Paket tanımlarını kopyala ve kur (React 19 peer-deps çözümü)
COPY package*.json ./
RUN npm install --legacy-peer-deps

# 2. Kaynak kodu kopyala ve derle (çıktı: .output/ — bağımsız Node sunucusu)
COPY . .
RUN npm run build

# 3. Ortam ayarları
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000

# 4. Önce bekleyen veritabanı geçişleri, sonra Node sunucusu
#    (veritabanına build sırasında değil, çalışırken bağlanılır)
CMD ["node", "scripts/start.mjs"]
