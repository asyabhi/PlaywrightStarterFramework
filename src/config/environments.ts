/**
 * Environment-specific configurations
 */
export const environmentConfig = {
  development: {
    baseURL: 'https://dev.example.com',
    apiURL: 'https://api-dev.example.com',
    timeout: 30000,
  },
  staging: {
    baseURL: 'https://staging.example.com',
    apiURL: 'https://api-staging.example.com',
    timeout: 30000,
  },
  production: {
    baseURL: 'https://example.com',
    apiURL: 'https://api.example.com',
    timeout: 30000,
  },
};

export type Environment = keyof typeof environmentConfig;

/**
 * Get environment configuration
 */
export function getEnvironmentConfig(env: Environment = 'development') {
  return environmentConfig[env];
}

/**
 * Get current environment
 */
export function getCurrentEnvironment(): Environment {
  const env = process.env.ENVIRONMENT as Environment;
  return env || 'development';
}
