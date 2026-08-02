import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createBookingRecord = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    date: v.string(),
    time: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("bookings", {
      name: args.name,
      email: args.email,
      company: args.company,
      date: args.date,
      time: args.time,
      notes: args.notes,
      status: "confirmed",
      createdAt: Date.now(),
    });
    return { success: true, id };
  },
});

export const listBookings = query({
  handler: async (ctx) => {
    return await ctx.db.query("bookings").order("desc").take(50);
  },
});
