import express, { type Request, type Response } from "express";
const app = express()
import { logger } from "./utilities/handleLogger.js"
import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });


const PORT: number = Number(process.env.PORT ?? 3000);

app.get('/', (req: Request, res: Response): void => {
  res.send("hello world");
  //logger.info("hello")
})


app.listen(PORT, () => {
  console.log(`Server is listening to ${PORT}`);
})
