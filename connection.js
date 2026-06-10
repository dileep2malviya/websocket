import {Redis} from 'ioredis'
import 'dotenv/config'

export const redisPublish = new Redis({
    host: process.env.RedisHost,
    port: process.env.RedisPort
})

export const redisSubscribe = new Redis({
    host: process.env.RedisHost,
    port: process.env.RedisPort
})