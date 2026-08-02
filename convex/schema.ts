import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  contactLeads: defineTable({
    name: v.string(),
    email: v.string(),
    briefing: v.string(),
    status: v.string(),
    createdAt: v.number(),
  }),
  resourceLeads: defineTable({
    email: v.string(),
    resourceKey: v.string(),
    consentVersion: v.string(),
    createdAt: v.number(),
  }),
  bookings: defineTable({
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    date: v.string(),
    time: v.string(),
    notes: v.optional(v.string()),
    status: v.string(),
    createdAt: v.number(),
  }),
});
