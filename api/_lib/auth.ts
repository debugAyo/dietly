import { createClient } from "@supabase/supabase-js";

export interface AuthenticatedUser {
  id: string;
  email?: string;
}

export async function requireAuth(req: any, res: any): Promise<AuthenticatedUser | null> {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === "https://YOUR_PROJECT.supabase.co") {
    res.status(503).json({
      error: "Authentication is not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env or Vercel Environment Variables.",
    });
    return null;
  }

  const authHeader = req.headers?.authorization || req.headers?.Authorization || "";
  const match = typeof authHeader === "string" ? authHeader.match(/^Bearer\s+(.+)$/i) : null;

  if (!match) {
    res.status(401).json({ error: "Unauthorized. Please log in to use Dietly AI features." });
    return null;
  }

  const token = match[1].trim();
  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    res.status(401).json({ error: "Invalid or expired session. Please log in again." });
    return null;
  }

  return { id: data.user.id, email: data.user.email };
}

export const WEEKLY_CHAT_LIMIT = 25;

export interface WeeklyQuotaResult {
  allowed: boolean;
  role: string;
  used: number;
  limit: number | null; // null = unlimited (admin)
}

export async function checkWeeklyChatQuota(
  req: any,
  userId: string
): Promise<WeeklyQuotaResult> {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return { allowed: true, role: "user", used: 0, limit: WEEKLY_CHAT_LIMIT };
  }

  const authHeader = req.headers?.authorization || req.headers?.Authorization || "";
  const token = typeof authHeader === "string" ? authHeader.replace(/^Bearer\s+/i, "").trim() : "";

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
  });

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  const role = profile?.role || "user";
  if (role === "admin") {
    return { allowed: true, role, used: 0, limit: null };
  }

  const weekAgoIso = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("chat_messages")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("sender", "user")
    .gte("created_at", weekAgoIso);

  const used = typeof count === "number" ? count : 0;
  return {
    allowed: used < WEEKLY_CHAT_LIMIT,
    role,
    used,
    limit: WEEKLY_CHAT_LIMIT,
  };
}
