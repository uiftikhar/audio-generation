import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { configValidationSchema } from './validation.schema';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.local'],
      validationSchema: configValidationSchema,
      validationOptions: {
        allowUnknown: true,
        abortEarly: true,
      },
      load: [
        () => ({
          server: {
            port: parseInt(process.env.PORT || '3000', 10),
            host: process.env.HOST || 'localhost',
          },
          audio: {
            elevenlabsApiKey: process.env.ELEVENLABS_API_KEY,
            outputDirectory: process.env.AUDIO_OUTPUT_DIR || './generated_audio',
          },
        }),
      ],
    }),
  ],
  exports: [NestConfigModule],
})
export class ConfigModule {}
