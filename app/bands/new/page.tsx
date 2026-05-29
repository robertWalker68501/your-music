import { FormFieldControl, TextareaField } from "@/components/forms/form-field-control";
import { TiptapField } from "@/components/forms/tiptap-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createBand } from "@/server/actions/band.actions";

export default function NewBandPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Card>
        <CardHeader>
          <CardTitle>Create a band</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createBand} className="grid gap-5">
            <FormFieldControl label="Band name" name="name" />
            <TextareaField label="Short bio" name="bio" />
            <TiptapField name="longBio" label="Long-form bio draft" />
            <FormFieldControl label="Genre" name="genre" />
            <FormFieldControl label="Location" name="location" />
            <FormFieldControl label="Website" name="websiteUrl" />
            <Button className="w-fit">Create band</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
