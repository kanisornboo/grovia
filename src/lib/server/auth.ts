import { createClerkClient, verifyToken } from "@clerk/backend";

/**
 * Family-only access for API routes.
 *
 * Every request must carry a Clerk session token (`Authorization: Bearer …`),
 * and the signed-in account must have a *verified* email listed in the
 * FAMILY_EMAILS server environment variable (comma-separated).
 *
 * Fails closed: if CLERK_SECRET_KEY or FAMILY_EMAILS is missing, nobody gets in.
 */

export type FamilyMember = {
  userId: string;
  /** Short display name used for "added by" / "bought by" */
  name: string;
};

type AuthResult = { member: FamilyMember } | { response: Response };

const MEMBER_CACHE_MS = 5 * 60 * 1000;
const memberCache = new Map<string, { member: FamilyMember; expiresAt: number }>();

let clerkClient: ReturnType<typeof createClerkClient> | null = null;
const getClerkClient = (secretKey: string) => {
  clerkClient ??= createClerkClient({ secretKey });
  return clerkClient;
};

const getFamilyEmails = () =>
  new Set(
    (process.env.FAMILY_EMAILS ?? "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );

const deny = (status: 401 | 403 | 500, code: string, error: string): AuthResult => ({
  response: Response.json({ error, code }, { status })
});

/**
 * Use at the top of every API route:
 *
 *   const auth = await authorizeFamilyMember(request);
 *   if ("response" in auth) return auth.response;
 *   const { member } = auth;
 */
export async function authorizeFamilyMember(request: Request): Promise<AuthResult> {
  const secretKey = process.env.CLERK_SECRET_KEY;
  const familyEmails = getFamilyEmails();

  if (!secretKey || familyEmails.size === 0) {
    console.error(
      "Family access is not configured: set CLERK_SECRET_KEY and FAMILY_EMAILS in the server environment."
    );
    return deny(500, "not_configured", "Server is not configured for family access");
  }

  const token = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "").trim();
  if (!token) {
    return deny(401, "unauthenticated", "Please sign in");
  }

  let userId: string;
  try {
    const payload = await verifyToken(token, { secretKey });
    userId = payload.sub;
  } catch {
    return deny(401, "unauthenticated", "Your session has expired. Please sign in again");
  }

  const cached = memberCache.get(userId);
  if (cached && cached.expiresAt > Date.now()) {
    return { member: cached.member };
  }

  try {
    const user = await getClerkClient(secretKey).users.getUser(userId);

    // Only verified addresses count, so nobody can claim a family email they don't own.
    const verifiedEmails = user.emailAddresses
      .filter((address) => address.verification?.status === "verified")
      .map((address) => address.emailAddress.toLowerCase());

    const familyEmail = verifiedEmails.find((email) => familyEmails.has(email));
    if (!familyEmail) {
      return deny(403, "not_family", "This account isn't on the family list");
    }

    const member: FamilyMember = {
      userId,
      name: user.firstName?.trim() || user.username || familyEmail.split("@")[0]
    };

    memberCache.set(userId, { member, expiresAt: Date.now() + MEMBER_CACHE_MS });
    return { member };
  } catch (error) {
    console.error("Failed to look up Clerk user", error);
    return deny(500, "auth_lookup_failed", "Couldn't check your account. Please try again");
  }
}
