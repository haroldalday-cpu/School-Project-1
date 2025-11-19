"use server";

import { createAdminClient, createSessionClient } from "@/lib/appwrite";
import { appwriteConfig } from "@/lib/appwrite/config";
import { Query, ID } from "node-appwrite";
import { parseStringify } from "@/lib/utils";
import { cookies } from "next/headers";
import { avatarPlaceholderUrl } from "@/constants";
import { redirect } from "next/navigation";

const getUserByEmail = async (email: string) => {
  const { databases } = await createAdminClient();

  const result = await databases.listDocuments(
    appwriteConfig.databaseId,
    appwriteConfig.usersCollectionId,
    [Query.equal("email", [email])],
  );

  return result.total > 0 ? result.documents[0] : null;
};

const handleError = (error: unknown, message: string) => {
  console.log(error, message);
  throw error;
};

// Commented out: No longer needed for password auth
// export const sendEmailOTP = async ({ email }: { email: string }) => { ... };

export const createAccount = async ({
  fullName,
  email,
  password, // Added password parameter
}: {
  fullName: string;
  email: string;
  password: string; // Added password type
}) => {
  const existingUser = await getUserByEmail(email);

  if (!existingUser) {
    const { account, databases } = await createAdminClient();

    // Create user with email/password in Appwrite
    const user = await account.create(ID.unique(), email, password, fullName);
    const accountId = user.$id; // Get the new user ID

    // Create user document in database
    await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.usersCollectionId,
      ID.unique(),
      {
        fullName,
        email,
        avatar: avatarPlaceholderUrl,
        accountId,
      },
    );

    return parseStringify({ accountId });
  } else {
    throw new Error("User already exists");
  }
};

// Commented out: No longer needed for password auth (replaced by signInUser)
// export const verifySecret = async ({ accountId, password }: { accountId: string; password: string; }) => { ... };

export const getCurrentUser = async () => {
  try {
    const { databases, account } = await createSessionClient();

    const result = await account.get();

    const user = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.usersCollectionId,
      [Query.equal("accountId", result.$id)],
    );

    if (user.total <= 0) return null;

    return parseStringify(user.documents[0]);
  } catch (error) {
    console.log(error);
  }
};

export const signOutUser = async () => {
  const { account } = await createSessionClient();

  try {
    await account.deleteSession("current");
    (await cookies()).delete("appwrite-session");
  } catch (error) {
    handleError(error, "Failed to sign out user");
  } finally {
    redirect("/sign-in");
  }
};

export const signInUser = async ({
  email,
  password, // Added password parameter
}: {
  email: string;
  password: string; // Added password type
}) => {
  try {
    const { account } = await createAdminClient();

    // Create session with email/password
    const session = await account.createEmailPasswordSession(email, password);

    // Set session cookie
    (await cookies()).set("appwrite-session", session.secret, {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: true,
    });

    // Get user data
    const user = await getUserByEmail(email);
    if (!user) throw new Error("User not found");

    return parseStringify({ accountId: user.accountId });
  } catch (error) {
    handleError(error, "Failed to sign in user");
  }
};
