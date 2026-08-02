import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const recordResourceUnlock = mutation({
  args: {
    email: v.string(),
    resourceKey: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("resourceLeads", {
      email: args.email,
      resourceKey: args.resourceKey,
      consentVersion: "2026.1",
      createdAt: Date.now(),
    });
    return { success: true, id };
  },
});

export const listResourceLeads = query({
  handler: async (ctx) => {
    return await ctx.db.query("resourceLeads").order("desc").take(50);
  },
});
