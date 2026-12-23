import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Users, Trash2 } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';

export const TeamTab = ({ s }: { s: TeamCollaboration }) => {
  const {
    teamMembers,
    handleRemoveMember,
    getRoleColor,
  } = s;

  return (
    <>
      <TabsContent value="team" className="space-y-4">
        {teamMembers.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No has invitado a ningún miembro todavía</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {teamMembers.map((member) => (
              <Card key={member.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{member.member_email}</CardTitle>
                      <CardDescription>
                        Invitado: {new Date(member.invited_at).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Badge className={getRoleColor(member.role)}>
                        {member.role}
                      </Badge>
                      <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                        {member.status === 'active' ? 'Activo' : member.status === 'pending' ? 'Pendiente' : 'Inactivo'}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveMember(member.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </>
  );
};
