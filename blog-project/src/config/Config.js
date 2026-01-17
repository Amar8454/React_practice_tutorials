const Config = {
  appwriteApiEndpoint: String(import.meta.env.VITE_APPWRITE_API_ENDPOINT),
  appwriteProductId: String(import.meta.env.VITE_APPWRITE_PORJECT_ID),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
  appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
  appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
};

export default Config;
