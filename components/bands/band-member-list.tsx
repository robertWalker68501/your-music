import { Badge } from "@/components/ui/badge";

export function BandMemberList({ members }: { members: Array<{ name: string; role: string; isAdmin?: boolean }> }) {
  return (
    <ul className="grid gap-3">
      {members.map((member) => (
        <li key={`${member.name}-${member.role}`} className="flex items-center justify-between rounded-md border bg-card p-3">
          <div>
            <p className="font-medium">{member.name}</p>
            <p className="text-sm text-muted-foreground">{member.role}</p>
          </div>
          {member.isAdmin ? <Badge>Admin</Badge> : null}
        </li>
      ))}
    </ul>
  );
}
