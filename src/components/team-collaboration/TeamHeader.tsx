import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { UserPlus, ListTodo } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';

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
  } = s;

  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Colaboración en Equipo</h1>
          <p className="text-muted-foreground">Invita miembros y asigna tareas para trabajar en equipo</p>
        </div>

        <div className="flex gap-3">
          <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Rol</Label>
                  <Select
                    value={inviteForm.role}
                    onValueChange={(value: 'admin' | 'editor' | 'viewer') => setInviteForm({ ...inviteForm, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrador (acceso total)</SelectItem>
                      <SelectItem value="editor">Editor (crear y editar)</SelectItem>
                      <SelectItem value="viewer">Visualizador (solo lectura)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Enviando...' : 'Enviar Invitación'}
                </Button>
              </form>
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
                      {teamMembers.filter(m => m.status === 'active').map((member) => (
                        <SelectItem key={member.id} value={member.member_id || member.member_email}>
                          {member.member_email} ({member.role})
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
