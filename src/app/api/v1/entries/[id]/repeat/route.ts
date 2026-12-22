import { route } from "@/server/http";
import { repeatEntry } from "@/server/services/entries";

export const POST = route<{ id: string }>(
  { access: "onboarded", rateLimit: { name: "entry-write", max: 120, windowMs: 60_000 } },
  async ({ user, req, params }) => {
    const result = await repeatEntry(user, params.id, await req.json().catch(() => ({})), req.headers);
    return Response.json(result, { status: result.duplicate ? 200 : 201 });
  },
);
