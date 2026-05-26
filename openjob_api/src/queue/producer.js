import amqp from 'amqplib';

const QUEUE_NAME = 'application:notify';

const getRabbitMQUrl = () => {
  const { RABBITMQ_USER, RABBITMQ_PASSWORD, RABBITMQ_HOST, RABBITMQ_PORT } = process.env;
  const user = RABBITMQ_USER || 'guest';
  const pass = RABBITMQ_PASSWORD || 'guest';
  const host = RABBITMQ_HOST || 'localhost';
  const port = RABBITMQ_PORT || 5672;
  return `amqp://${user}:${pass}@${host}:${port}`;
};

const ProducerService = {
  async sendApplicationNotification(applicationId) {
    const url = getRabbitMQUrl();
    const connection = await amqp.connect(url);
    const channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, { durable: true });

    const message = JSON.stringify({ application_id: applicationId });
    channel.sendToQueue(QUEUE_NAME, Buffer.from(message), { persistent: true });

    setTimeout(() => connection.close(), 1000);
  },
};

export { QUEUE_NAME, getRabbitMQUrl };
export default ProducerService;
