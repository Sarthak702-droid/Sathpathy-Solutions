import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const submitBriefing = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    briefing: v.string(),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("contactLeads", {
      name: args.name,
      email: args.email,
      briefing: args.briefing,
      status: "new",
      createdAt: Date.now(),
    });
    return { success: true, id };
  },
});

export const listBriefings = query({
  handler: async (ctx) => {
    return await ctx.db.query("contactLeads").order("desc").take(50);
  },
});
