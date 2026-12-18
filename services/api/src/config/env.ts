export interface AppEnv {
  port: number;
  nodeEnv: string;
  mongoUri: string;
}

export function loadEnv(): AppEnv {
  return {
    port: Number(process.env.PORT ?? 4000),
    nodeEnv: process.env.NODE_ENV ?? 'development',
    mongoUri: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/bachat_dev',
  };
}
