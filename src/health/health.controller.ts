import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  getHealth() {
    const apiKey = this.configService.get('audio.elevenlabsApiKey');
    
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'meeting-audio-service',
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      dependencies: {
        elevenlabs: apiKey ? 'configured' : 'missing',
        ffmpeg: 'requires_system_install',
      },
    };
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness check' })
  getReadiness() {
    const apiKey = this.configService.get('audio.elevenlabsApiKey');
    
    if (!apiKey) {
      return {
        status: 'not_ready',
        reason: 'ELEVENLABS_API_KEY not configured',
      };
    }

    return {
      status: 'ready',
      timestamp: new Date().toISOString(),
    };
  }
}
