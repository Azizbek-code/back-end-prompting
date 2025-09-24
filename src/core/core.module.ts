import { Global, Module } from "@nestjs/common";
import { DataBaseModule } from "./database/database.module";
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'

@Global()
@Module({
    imports: [DataBaseModule, ConfigModule.forRoot({
        envFilePath: '.env',
        isGlobal: true,
    }), JwtModule.registerAsync({
        global: true,
        imports: [JwtModule],
        useFactory: (configService: ConfigService) => ({
            secret: configService.get('JWT_KEY'),
            signOptions: {
                expiresIn: '1h',
            },
        }),
        inject: [ConfigService],
    })],
    providers: [],
})
export class CoreModule { }