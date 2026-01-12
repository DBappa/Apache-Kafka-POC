const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'my-kafka-app',
  brokers: ['localhost:9092'],
});

const consumer = kafka.consumer({ groupId: 'consumer-test-group' });


const run = async () => {
    await consumer.connect();
    console.log('Consumer Connected!');

    await consumer.subscribe({ topic: 'test1', fromBeginning: true });
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log({ topic, partition, value: message.value.toString() })
        }
    })
    await consumer.disconnect();
}

run();