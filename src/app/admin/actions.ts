"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  adminAuthConfigured,
  clearAdminSession,
  createAdminSession,
  requireAdmin,
  verifyAdminPassword,
} from "@/lib/admin-auth";
import { intakeStatuses, recordIntake, updateIntake } from "@/lib/intakes";
import { parseLeadSource } from "@/lib/acquisition";
import { parseJobTracking, saveJobTracking } from "@/lib/job-tracking";

export type LoginState = { error?: string } | undefined;

export async function loginAction(
  _state: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!adminAuthConfigured()) {
    return { error: "Admin access is not configured." };
  }

  const password = String(formData.get("password") ?? "").slice(0, 300);

  if (!verifyAdminPassword(password)) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { error: "Password is incorrect." };
  }

  await createAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function updateIntakeAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const notes = String(formData.get("notes") ?? "");
  const reported = formData.get("reportedSource");
  const reportedSource = parseLeadSource(reported);
  const validId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);

  if (!validId || !intakeStatuses.includes(status as (typeof intakeStatuses)[number])
    || (reported !== null && reported !== "" && reportedSource === null)) {
    throw new Error("Invalid intake update.");
  }

  await updateIntake({
    id,
    status: status as (typeof intakeStatuses)[number],
    notes,
    ...(reported !== null && { reportedSource, qualified: formData.get("qualified") === "on" }),
  });
  revalidatePath("/admin");
  revalidatePath(`/admin/intakes/${id}`);
}

export async function recordOfflineIntakeAction(formData: FormData) {
  await requireAdmin();
  const field = (name: string) => String(formData.get(name) ?? "").trim();
  const id = field("id");
  const channel = field("channel");
  const name = field("name").slice(0, 110);
  const phone = field("phone").slice(0, 60);
  const email = field("email").slice(0, 254);
  const location = field("location").slice(0, 120);
  const service = field("service").slice(0, 120);
  const source = field("reportedSource");
  const reportedSource = parseLeadSource(source);
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
    || !["phone", "email"].includes(channel) || !name || !service || (!email && !phone)
    || (email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) || (source && !reportedSource)) {
    redirect("/admin?offline=invalid#offline-intake");
  }
  await recordIntake({
    id, name, phone, email, location, service, details: field("details").slice(0, 5000),
    sourcePage: channel === "phone" ? "Phone inquiry" : "Business inbox", referrer: "", reportedSource,
  });
  revalidatePath("/admin");
  redirect(`/admin/intakes/${id}`);
}

export async function updateJobTrackingAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    throw new Error("Invalid intake ID.");
  }
  const url = `/admin/intakes/${id}`;
  const tracking = parseJobTracking(formData);
  if (!tracking) redirect(`${url}?tracking=invalid#tracking`);
  if (!await saveJobTracking(id, tracking)) redirect(`${url}?tracking=conflict#tracking`);
  revalidatePath("/admin");
  revalidatePath(url);
  redirect(`${url}?tracking=saved#tracking`);
}
