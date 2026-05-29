import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { FormFieldControl, TextareaField } from "@/components/forms/form-field-control";
import { ImagePicker } from "@/components/forms/image-picker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { updateProfile } from "@/server/actions/profile.actions";

export const dynamic = "force-dynamic";

export default async function DashboardProfilePage() {
  const session = await getSession();
  const user = session?.user?.id ? await db.user.findUnique({ where: { id: session.user.id } }) : null;

  return (
    <DashboardShell title="Profile">
      <Card>
        <CardHeader>
          <CardTitle>Edit public profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateProfile} className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <FormFieldControl label="Display name" name="displayName" defaultValue={user?.displayName ?? user?.name ?? ""} />
              <FormFieldControl label="Username" name="username" defaultValue={user?.username ?? ""} />
            </div>
            <TextareaField label="Bio" name="bio" defaultValue={user?.bio ?? ""} />
            <FormFieldControl label="Location" name="location" defaultValue={user?.location ?? ""} />
            <div className="max-w-md">
              <ImagePicker endpoint="profileImageUploader" name="avatarUrl" label="Avatar upload" defaultValue={user?.avatarUrl ?? user?.image} />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FormFieldControl label="Website" name="websiteUrl" defaultValue={user?.websiteUrl ?? ""} />
              <FormFieldControl label="YouTube" name="youtubeUrl" defaultValue={user?.youtubeUrl ?? ""} />
              <FormFieldControl label="Instagram" name="instagramUrl" defaultValue={user?.instagramUrl ?? ""} />
              <FormFieldControl label="TikTok" name="tiktokUrl" defaultValue={user?.tiktokUrl ?? ""} />
              <FormFieldControl label="Spotify" name="spotifyUrl" defaultValue={user?.spotifyUrl ?? ""} />
              <FormFieldControl label="SoundCloud" name="soundcloudUrl" defaultValue={user?.soundcloudUrl ?? ""} />
            </div>
            <Button className="w-fit">Save profile</Button>
          </form>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
