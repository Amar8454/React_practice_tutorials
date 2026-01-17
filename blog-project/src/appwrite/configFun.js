import { Client, Databases, ID, Query, Storage } from "appwrite";
import Config from "../config/Config";

export class ConfigServices {
  client = new Client();
  databases;
  storage;

  constructor() {
    this.client
      .setEndpoint(Config.appwriteApiEndpoint)
      .setProject(Config.appwriteProductId);
    this.databases = new Databases(this.client);
    this.storage = new Storage(this.client);
  }

  async createPost({ title, slug, content, userId, status, featuredImage }) {
    try {
      return await this.databases.createRow(
        Config.appwriteDatabaseId,
        Config.appwriteCollectionId,
        ID.unique(),
        { title, content, status, featuredImage, userId }
      );
    } catch (error) {
      console.log("createDatabase error :", error);
    }
  }

  async updatePost(slug, { title, status, content, featuredImage }) {
    try {
      await this.databases.updateDocument(
        Config.appwriteDatabaseId,
        Config.appwriteCollectionId,
        slug,
        { title, content, featuredImage, status }
      );
    } catch (error) {
      console.log("updateDatabase error :", error);
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        Config.appwriteDatabaseId,
        Config.appwriteCollectionId,
        slug
      );
      return true;
    } catch (error) {
      console.log("deleteDatabase error: ", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      await this.databases.getDocument(
        Config.appwriteDatabaseId,
        Config.appwriteCollectionId,
        slug
      );
    } catch (error) {
      console.log("getPost error :", error);
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        Config.appwriteDatabaseId,
        Config.appwriteCollectionId,
        queries
      );
    } catch (error) {
      console.log("getPosts error :", error);
    }
  }

  async imageFile(file) {
    try {
      return await this.storage.createFile(
        Config.appwriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.log("ImageFile error :", error);
    }
  }

  async deleteImageFile(fileId) {
    try {
      return await this.storage.deleteFile(Config.appwriteBucketId, fileId);
    } catch (error) {
      console.log("deleteImageFile error :", error);
    }
  }

  getFileView(fileId) {
    return this.storage.getFileView(Config.appwriteBucketId, fileId);
  }
}

const postConfigData = new ConfigServices();
export default postConfigData;
