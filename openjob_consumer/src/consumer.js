import 'dotenv/config';
import amqp from 'amqplib';
import ApplicationService from './ApplicationService.js';
import MailSender from './MailSender.js';
import Listener from './Listener.js';

const init = async () => {
  const applicationService = new ApplicationService();
  const mailSender = new MailSender();
  const listener = new Listener(applicationService, mailSender);

  const {
    RABBITMQ_USER     = 'guest',
    RABBITMQ_PASSWORD = 'guest',
    RABBITMQ_HOST     = 'localhost',
    RABBITMQ_PORT     = 5672,
  } = process.env;

  const rabbitMqUrl = `amqp://${RABBITMQ_USER}:${RABBITMQ_PASSWORD}@${RABBITMQ_HOST}:${RABBITMQ_PORT}`;

  const connection = await amqp.connect(rabbitMqUrl);
  const channel = await connection.createChannel();

  await channel.assertQueue('application:notify', { durable: true });

  channel.consume('application:notify', listener.listen, { noAck: true });

  console.log(`[Consumer] Terhubung ke RabbitMQ: ${RABBITMQ_HOST}:${RABBITMQ_PORT}`);
  console.log('[Consumer] Mendengarkan queue: application:notify');
};

init().catch((err) => {
  console.error('[Consumer] Fatal error:', err.message);
  process.exit(1);
});
