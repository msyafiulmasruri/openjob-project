# OpenJob Consumer

RabbitMQ consumer untuk OpenJob v2 — memproses lamaran dan mengirim email notifikasi ke pemilik lowongan.

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Salin .env.example ke .env dan sesuaikan
cp .env.example .env

# Jalankan consumer
npm start

# Development (dengan nodemon)
npm run start:dev
```

## Environment Variables

| Variabel | Keterangan |
|---|---|
| `PGUSER` | Username PostgreSQL |
| `PGPASSWORD` | Password PostgreSQL |
| `PGDATABASE` | Nama database PostgreSQL |
| `PGHOST` | Host PostgreSQL |
| `PGPORT` | Port PostgreSQL |
| `RABBITMQ_HOST` | Host RabbitMQ |
| `RABBITMQ_PORT` | Port RabbitMQ |
| `RABBITMQ_USER` | Username RabbitMQ |
| `RABBITMQ_PASSWORD` | Password RabbitMQ |
| `MAIL_HOST` | SMTP host (misal: smtp.gmail.com) |
| `MAIL_PORT` | SMTP port (misal: 587) |
| `MAIL_USER` | Email pengirim |
| `MAIL_PASSWORD` | Password / App Password email |
