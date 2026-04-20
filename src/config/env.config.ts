interface Configuration {
  port: number;
  mongodbUri: string;
  corsOrigin: string;
  secretKey: string;
  hashSecret: string;
}

export default (): Configuration => {
  const { PORT, MONGO_URI, CORS_ORIGIN, SECRET_KEY, HASH_SECRET } = process.env;

  if (!PORT || !MONGO_URI || !CORS_ORIGIN || !SECRET_KEY || !HASH_SECRET) {
    throw new Error('Missing required environment variables');
  }

  return {
    port: Number(PORT),
    mongodbUri: MONGO_URI,
    corsOrigin: CORS_ORIGIN,
    secretKey: SECRET_KEY,
    hashSecret: HASH_SECRET,
  };
};
