import { z } from "zod";

// Phone number regex accommodating international + local Indian format
const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,16}$/;

export const auditFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(120, "Email address too long"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please provide a valid contact phone number")
    .max(25, "Phone number too long"),
  websiteUrl: z
    .string()
    .trim()
    .min(3, "Please enter your website or brand URL")
    .max(200, "URL too long"),
  monthlyAdSpend: z
    .string()
    .trim()
    .min(1, "Please select an estimated monthly ad spend range"),
  growthBottleneck: z
    .string()
    .trim()
    .max(1000, "Description must be under 1,000 characters")
    .optional()
    .or(z.literal("")),
  website_hp: z.string().optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must accept the data processing terms"),
});

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(120, "Email address too long"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please provide a valid contact phone number")
    .max(25, "Phone number too long"),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  services: z.array(z.string()).optional().default([]),
  message: z
    .string()
    .trim()
    .min(5, "Please provide details about your inquiry")
    .max(2000, "Message must be under 2,000 characters"),
  website_hp: z.string().optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must accept the data processing terms"),
});

export const quoteFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid business email address")
    .max(120, "Email address too long"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please provide a valid phone number")
    .max(25, "Phone number too long"),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  website: z.string().trim().max(200).optional().or(z.literal("")),
  services: z.array(z.string()).optional().default([]),
  adBudget: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  website_hp: z.string().optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must accept the data processing terms"),
});

export const careersFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(120, "Email address too long"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please provide a valid phone number")
    .max(25, "Phone number too long"),
  role: z.string().trim().min(2, "Please select a role"),
  portfolioUrl: z.string().trim().max(200).optional().or(z.literal("")),
  shortNote: z.string().trim().max(1500).optional().or(z.literal("")),
  website_hp: z.string().optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must accept the data processing terms"),
});

export const grievanceConcernTypes = [
  "privacy or data",
  "service",
  "billing",
  "website content",
  "other",
] as const;

export const grievanceFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(120, "Email address too long"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please provide a valid phone number")
    .max(25, "Phone number too long"),
  concernType: z.enum(grievanceConcernTypes, {
    message: "Please select a valid type of concern",
  }),
  description: z
    .string()
    .trim()
    .min(10, "Please provide a description of at least 10 characters")
    .max(3000, "Description must be under 3,000 characters"),
  website_hp: z.string().optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must agree to the Privacy Policy"),
});
