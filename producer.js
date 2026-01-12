const kafkajs = require('kafkajs');

const kafka = new kafkajs.Kafka({
    clientId: 'my-kafka-app',
    brokers:['localhost:9092']
});

const producer = kafka.producer();

const run = async () => {
    await producer.connect();
    console.log('Producer Connected!');

    const result = producer.send({
        topic: 'test1',
        messages: [
            { value : 'My Message 1' }
        ]
    });
    console.log ('Message Sent on Topic: test1');
    console.log(result);
    await producer.disconnect();
}

run();