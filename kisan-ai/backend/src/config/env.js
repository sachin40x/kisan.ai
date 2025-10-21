const dotenv = require('dotenv');

dotenv.config();

const getEnv = (key, defaultValue = undefined) => {
  const value = process.env[key];
  return value !== undefined ? value : defaultValue;
};

module.exports = {
  NODE_ENV: getEnv('NODE_ENV', 'development'),
  PORT: parseInt(getEnv('PORT', '8080'), 10),
  MONGODB_URI: getEnv('MONGODB_URI', ''),
  FRONTEND_ORIGIN: getEnv('FRONTEND_ORIGIN', '*'),
  OPENWEATHER_API_KEY: getEnv('OPENWEATHER_API_KEY', ''),
  AGMARKNET_API_KEY: getEnv('AGMARKNET_API_KEY', ''),
  AGMARKNET_RESOURCE_ID: getEnv('AGMARKNET_RESOURCE_ID', ''),
  TWILIO_ACCOUNT_SID: getEnv('TWILIO_ACCOUNT_SID', ''),
  TWILIO_AUTH_TOKEN: getEnv('TWILIO_AUTH_TOKEN', ''),
  TWILIO_FROM_NUMBER: getEnv('TWILIO_FROM_NUMBER', ''),
  FIREBASE_PROJECT_ID: getEnv('FIREBASE_PROJECT_ID', ''),
  FIREBASE_CLIENT_EMAIL: getEnv('FIREBASE_CLIENT_EMAIL', ''),
  FIREBASE_PRIVATE_KEY: getEnv('FIREBASE_PRIVATE_KEY', ''),
};
