import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { UserPlus, ListTodo, Copy } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';
import { TEAM_ROLES, roleLabel, type TeamRole } from '@/lib/team-roles';

export const TeamHeader = ({ s }: { s: TeamCollaboration }) => {
  const {
    teamMembers,
    posts,
    isInviteDialogOpen,
    setIsInviteDialogOpen,
    isTaskDialogOpen,
    setIsTaskDialogOpen,
    isLoading,
    inviteForm,
    setInviteForm,
    taskForm,
    setTaskForm,
    handleInviteMember,
    handleAssignTask,
    lastInviteLink,
    setLastInviteLink,
  } = s;

  const copyLink = () => {
    if (lastInviteLink) navigator.clipboard.writeText(lastInviteLink).then(() => s.toast({ title: 'Enlace copiado' }));
  };

  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Colaboración en Equipo</h1>
          <p className="text-muted-foreground">Invita a tu equipo con un enlace, define qué puede hacer cada persona y reparte tareas</p>
        </div>

        <div className="flex gap-3">
          <Dialog open={isInviteDialogOpen} onOpenChange={(open) => { setIsInviteDialogOpen(open); if (!open) setLastInviteLink(null); }}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Invitar Miembro
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invitar Miembro al Equipo</DialogTitle>
              </DialogHeader>
              {lastInviteLink ? (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Invitación creada. Copia este enlace y envíaselo por WhatsApp o correo; la app todavía no envía correos por sí sola.
                  </p>
                  <div className="flex gap-2">
                    <Input readOnly value={lastInviteLink} aria-label="Enlace de invitación" onFocus={(e) => e.target.select()} />
                    <Button type="button" onClick={copyLink}><Copy className="mr-2 h-4 w-4" />Copiar</Button>
                  </div>
                  <Button type="button" variant="outline" className="w-full" onClick={() => setLastInviteLink(null)}>Invitar a otra persona</Button>
                </div>
              ) : (
              <form onSubmit={handleInviteMember} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                    required
                    placeholder="email@ejemplo.com"
                  />
                  <p className="text-xs text-muted-foreground">Solo quien inicie sesión con este correo podrá aceptar la invitación.</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Rol</Label>
                  <Select
                    value={inviteForm.role}
                    onValueChange={(value: TeamRole) => setInviteForm({ ...inviteForm, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TEAM_ROLES.map((r) => (
                        <SelectItem key={r.value} value={r.value}>{r.label} — {r.description}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Creando...' : 'Crear invitación'}
                </Button>
              </form>
              )}
            </DialogContent>
          </Dialog>

          <Dialog open={isTaskDialogOpen} onOpenChange={setIsTaskDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <ListTodo className="mr-2 h-4 w-4" />
                Asignar Tarea
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Asignar Tarea</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAssignTask} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="post">Post</Label>
                  <Select
                    value={taskForm.post_id}
                    onValueChange={(value) => setTaskForm({ ...taskForm, post_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un post" />
                    </SelectTrigger>
                    <SelectContent>
                      {posts.map((post) => (
                        <SelectItem key={post.id} value={post.id}>
                          {post.title} - {post.platform}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assigned_to">Asignar a</Label>
                  <Select
                    value={taskForm.assigned_to}
                    onValueChange={(value) => setTaskForm({ ...taskForm, assigned_to: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un miembro" />
                    </SelectTrigger>
                    <SelectContent>
                      {teamMembers.filter(m => m.status === 'active' && m.member_id).map((member) => (
                        <SelectItem key={member.id} value={member.member_id as string}>
                          {member.member_email} ({roleLabel(member.role)})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="due_date">Fecha límite</Label>
                  <Input
                    id="due_date"
                    type="date"
                    value={taskForm.due_date}
                    onChange={(e) => setTaskForm({ ...taskForm, due_date: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notas</Label>
                  <Textarea
                    id="notes"
                    value={taskForm.notes}
                    onChange={(e) => setTaskForm({ ...taskForm, notes: e.target.value })}
                    rows={3}
                    placeholder="Instrucciones adicionales..."
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Asignando...' : 'Asignar Tarea'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
};
