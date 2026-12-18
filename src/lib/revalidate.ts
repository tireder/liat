import { revalidatePath } from "next/cache";

/**
 * The landing page is statically rendered and cached (ISR). Call this after any
 * write that changes what it shows (settings, hours, services, gallery, courses,
 * registrations, reviews) so the next visitor gets the new data immediately
 * instead of a stale cached copy.
 */
export function revalidateSite(): void {
    try {
        revalidatePath("/");
    } catch (error) {
        // Never fail a successful write because the cache purge did not go through
        console.error("Failed to revalidate site:", error);
    }
}
