import * as Joi from 'joi';

export const configValidationSchema = Joi.object({
  PORT: Joi.number().default(3000),
  HOST: Joi.string().default('localhost'),
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  
  // Audio Configuration
  ELEVENLABS_API_KEY: Joi.string().required(),
  AUDIO_OUTPUT_DIR: Joi.string().default('./generated_audio'),
});
