import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

client.user.create({
    data: {
        username: "john doe",
        password: "123456",
        age: 23,
        city: "Bhops Town"
    }
})