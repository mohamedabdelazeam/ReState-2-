import { Account, Client, Databases } from "react-native-appwrite";

// Appwrite configuration
const config = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1",
  platform: "com.realestate.app",
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || "",
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || "",
  collectionId: process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID || "",
};

// Initialize Appwrite Client
const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId)
  .setPlatform(config.platform);

// Initialize services
export const account = new Account(client);
export const databases = new Databases(client);

export default client;
export { config };

