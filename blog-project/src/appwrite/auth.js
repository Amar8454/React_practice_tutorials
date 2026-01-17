import { Client, Account, ID } from "appwrite";
import Config from "../config/Config";

export class AuthServices {
  account;
  client = new Client();

  constructor() {
    this.client
      .setEndpoint(Config.appwriteApiEndpoint)
      .setProject(Config.appwriteProductId);
    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );

      if (userAccount) {
        return this.loginAccount({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.log("registerAccount error:", error);
    }
  }

  async loginAccount({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      console.log("loginAccount error: ", error);
    }
  }

  async getUserAccount() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("getUserAccount error:", error);
    }
    return null;
  }

  async logOutUserAccount() {
    try {
      return await this.account.deleteSessions();
    } catch (error) {
      console.log("logOutUserAccount error :", error);
    }
  }
}

const userAccountService = new AuthServices();
export default userAccountService;
