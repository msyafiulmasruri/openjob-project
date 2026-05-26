import 'dotenv/config';
import 'express-async-errors';
import server from './server/index.js';

const host = process.env.HOST || 'localhost';
const port = process.env.PORT || 3000;

server.listen(port, host, () => {
  console.log('');
  console.log(`Server OpenJob running on : http://${host}:${port}`);
  console.log(`Redis : ${process.env.REDIS_HOST || 'localhost'}`);
  console.log(
    `RabbitMQ : ${process.env.RABBITMQ_HOST || 'localhost'}:${process.env.RABBITMQ_PORT || 5672}`,
  );
});
