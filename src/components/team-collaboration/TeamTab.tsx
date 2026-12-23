import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, Trash2, Link2 } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';
import { TEAM_ROLES, type TeamRole } from '@/lib/team-roles';

export const TeamTab = ({ s }: { s: TeamCollaboration }) => {
  const { teamMembers, handleRemoveMember, handleChangeRole, copyInviteLink } = s;

  return (
    <TabsContent value="team" className="space-y-4">
      {teamMembers.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Todavía no has invitado a nadie</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {teamMembers.map((member) => (
            <Card key={member.id}>
              <CardContent className="flex flex-wrap items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{member.member_email}</p>
                  <p className="text-sm text-muted-foreground">Invitado el {new Date(member.invited_at).toLocaleDateString('es')}</p>
                </div>
                <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                  {member.status === 'active' ? 'Activo' : member.status === 'pending' ? 'Pendiente' : 'Inactivo'}
                </Badge>
                <Select value={member.role} onValueChange={(v) => handleChangeRole(member.id, v as TeamRole)}>
                  <SelectTrigger className="w-40" aria-label={`Rol de ${member.member_email}`}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TEAM_ROLES.map((r) => <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>)}
                  </SelectContent>
                </Select>
                {member.status === 'pending' && (
                  <Button variant="outline" size="sm" onClick={() => copyInviteLink(member.invite_token)}>
                    <Link2 className="mr-2 h-4 w-4" />Copiar enlace
                  </Button>
                )}
                <Button variant="ghost" size="icon" aria-label={`Quitar a ${member.member_email}`} onClick={() => handleRemoveMember(member.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </TabsContent>
  );
};
