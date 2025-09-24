import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OAuthModule } from './modules/o-auth/o-auth.module';
import { UsersModule } from './modules/users/users.module';
import { PromptingModule } from './modules/prompting/prompting.module';
import { CoursesModule } from './modules/courses/courses.module';
import { CoreModule } from './core/core.module';

@Module({
  imports: [OAuthModule, UsersModule, PromptingModule, CoursesModule,CoreModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
