import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Share2 } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';
import { canEditContent, roleLabel } from '@/lib/team-roles';

const STATUS_LABEL: Record<string, string> = { planned: 'Planificada', published: 'Publicada', cancelled: 'Cancelada' };

export const SharedTeams = ({ s }: { s: TeamCollaboration }) => {
  const { memberships, sharedPosts, handleAcceptInvite, handleLeaveTeam, handleSharedPostStatus } = s;
  const pending = memberships.filter((m) => m.status === 'pending');
  const active = memberships.filter((m) => m.status === 'active');

  return (
    <div className="space-y-4">
      {memberships.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Share2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Nadie ha compartido su calendario contigo todavía</p>
          </CardContent>
        </Card>
      )}

      {pending.map((m) => (
        <Card key={m.id} className="border-primary/40">
          <CardContent className="flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{m.owner_name} te invitó a su equipo</p>
              <p className="text-sm text-muted-foreground">Rol: {roleLabel(m.role)}</p>
            </div>
            <Button onClick={() => handleAcceptInvite(m.invite_token)}>Aceptar invitación</Button>
          </CardContent>
        </Card>
      ))}

      {active.map((m) => {
        const posts = sharedPosts.filter((p) => p.user_id === m.workspace_owner);
        const editable = canEditContent(m.role);
        return (
          <Card key={m.id}>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle>Calendario de {m.owner_name}</CardTitle>
                  <CardDescription>
                    Tu rol: {roleLabel(m.role)}. {editable ? 'Puedes cambiar el estado de las publicaciones.' : 'Solo puedes ver las publicaciones.'}
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleLeaveTeam(m.id)}>Salir del equipo</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {posts.length === 0 ? (
                <p className="text-sm text-muted-foreground">Este calendario todavía no tiene publicaciones.</p>
              ) : posts.map((post) => (
                <div key={post.id} className="flex flex-wrap items-center gap-3 rounded-md border p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{post.title}</p>
                    <p className="text-xs text-muted-foreground">{post.platform} · {post.scheduled_date}</p>
                  </div>
                  {editable ? (
                    <Select value={post.status} onValueChange={(v) => handleSharedPostStatus(post.id, v)}>
                      <SelectTrigger className="w-36" aria-label={`Estado de ${post.title}`}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.entries(STATUS_LABEL).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Badge variant="secondary">{STATUS_LABEL[post.status] ?? post.status}</Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export const SharedTab = ({ s }: { s: TeamCollaboration }) => (
  <TabsContent value="shared">
    <SharedTeams s={s} />
  </TabsContent>
);
