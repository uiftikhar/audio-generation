import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './config/config.module';
import { MeetingAudioModule } from './meeting-audio/meeting-audio.module';

@Module({
  imports: [ConfigModule, MeetingAudioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
