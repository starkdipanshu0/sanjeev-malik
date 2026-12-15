import type { Metadata } from "next";
import { AdminEditor } from "@/components/admin/AdminEditor";

export const metadata: Metadata = {
    title: "Post editor",
    description: "Draft a blog post and copy it out as article data.",
    robots: { index: false, follow: false },
};

export default function AdminPage() {
    return (
        <div className="shell page-top">
            <h1 className="display title-page text-graphite">Post editor</h1>
            <p className="mt-4 max-w-[40rem] text-lead">
                Write and arrange a post, check it in the preview, then copy the JSON into{" "}
                <code className="text-graphite">lib/articles.ts</code> to publish it. Nothing is saved from this page.
            </p>

            <div className="mt-12">
                <AdminEditor />
            </div>
        </div>
    );
}
