import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3 = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

async function testConnection() {
  console.log('Testing R2 connection...');
  try {
    await s3.send(new PutObjectCommand({
      Bucket: 'yaolmasaydi-media',
      Key: 'test-connection.txt',
      Body: 'Cloudflare R2 bağlantısı başarılı!',
      ContentType: 'text/plain',
    }));
    console.log('✅ Bağlantı BAŞARILI! Test dosyası yüklendi.');
  } catch (err) {
    console.error('❌ Bağlantı hatası:', err);
  }
}

testConnection();
