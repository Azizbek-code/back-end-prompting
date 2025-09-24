import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient} from '@prisma/client'

@Injectable()
export class PrismaService implements OnModuleInit{
    public db: PrismaClient
    constructor() {
        this.db = new PrismaClient()
    }

    async onModuleInit() {
        try {
            await this.db.$connect()
            console.log('db connected sucessfuly');
        } catch (error) {
            console.log(error);
            process.exit(1)
        }
    }
}