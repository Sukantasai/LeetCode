const{createClient} = require ('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-19856.crce263.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 19856
    }
});

module.exports = redisClient;