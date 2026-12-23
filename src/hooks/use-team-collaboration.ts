import { useState, useEffect } from 'react';
import type { Tables } from '@/integrations/supabase/types';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import type { TeamMember } from '@/types/team-collaboration';

export type TaskRow = Tables<'task_assignments'> & {
  post: Pick<Tables<'editorial_calendar'>, 'title' | 'content' | 'platform' | 'scheduled_date'> | null;
};

export function useTeamCollaboration() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [myTasks, setMyTasks] = useState<TaskRow[]>([]);
  const [assignedTasks, setAssignedTasks] = useState<TaskRow[]>([]);
  const [posts, setPosts] = useState<Pick<Tables<'editorial_calendar'>, 'id' | 'title' | 'platform' | 'scheduled_date'>[]>([]);
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();

  const [inviteForm, setInviteForm] = useState({
    email: '',
    role: 'viewer' as 'admin' | 'editor' | 'viewer',
  });

  const [taskForm, setTaskForm] = useState({
    post_id: '',
    assigned_to: '',
    due_date: '',
    notes: '',
  });

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUser(user);
      loadData(user.id);
    } else {
      toast({
        title: "Autenticación requerida",
        description: "Debes iniciar sesión para acceder a la colaboración",
        variant: "destructive",
      });
    }
  };

  const loadData = async (userId: string) => {
    // Load team members
    const { data: members } = await supabase
      .from('team_members')
      .select('*')
      .eq('workspace_owner', userId)
      .order('invited_at', { ascending: false });

    setTeamMembers((members || []) as TeamMember[]);

    // Load posts for task assignment
    const { data: postsData } = await supabase
      .from('editorial_calendar')
      .select('id, title, platform, scheduled_date')
      .eq('user_id', userId)
      .eq('status', 'planned')
      .order('scheduled_date', { ascending: true });

    setPosts(postsData || []);

    // Load my tasks (assigned to me)
    const { data: tasks } = await supabase
      .from('task_assignments')
      .select(`
        *,
        post:editorial_calendar(title, content, platform, scheduled_date)
      `)
      .eq('assigned_to', userId)
      .order('created_at', { ascending: false });

    setMyTasks((tasks || []) as unknown as TaskRow[]);

    // Load tasks I assigned
    const { data: assigned } = await supabase
      .from('task_assignments')
      .select(`
        *,
        post:editorial_calendar(title, content, platform, scheduled_date)
      `)
      .eq('assigned_by', userId)
      .order('created_at', { ascending: false});

    setAssignedTasks((assigned || []) as unknown as TaskRow[]);
  };

  const handleInviteMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsLoading(true);

    const { error } = await supabase
      .from('team_members')
      .insert({
        workspace_owner: user.id,
        member_email: inviteForm.email,
        role: inviteForm.role,
        status: 'pending',
      });

    if (error) {
      toast({
        title: "Error",
        description: error.message.includes('duplicate') ? 
          "Este miembro ya ha sido invitado" : 
          "No se pudo enviar la invitación",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    toast({
      title: "¡Invitación enviada!",
      description: `Se ha enviado una invitación a ${inviteForm.email}`,
    });

    setInviteForm({ email: '', role: 'viewer' });
    setIsInviteDialogOpen(false);
    loadData(user.id);
    setIsLoading(false);
  };

  const handleAssignTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsLoading(true);

    const { error } = await supabase
      .from('task_assignments')
      .insert({
        post_id: taskForm.post_id,
        assigned_to: taskForm.assigned_to,
        assigned_by: user.id,
        due_date: taskForm.due_date || null,
        notes: taskForm.notes || null,
        status: 'pending',
      });

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo asignar la tarea",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    toast({
      title: "¡Tarea asignada!",
      description: "La tarea ha sido asignada exitosamente",
    });

    setTaskForm({ post_id: '', assigned_to: '', due_date: '', notes: '' });
    setIsTaskDialogOpen(false);
    loadData(user.id);
    setIsLoading(false);
  };

  const handleUpdateTaskStatus = async (taskId: string, newStatus: 'pending' | 'in_progress' | 'completed') => {
    const { error } = await supabase
      .from('task_assignments')
      .update({ status: newStatus })
      .eq('id', taskId);

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo actualizar el estado de la tarea",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Estado actualizado",
      description: "El estado de la tarea ha sido actualizado",
    });

    if (user) loadData(user.id);
  };

  const handleRemoveMember = async (memberId: string) => {
    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('id', memberId);

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo eliminar el miembro",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Miembro eliminado",
      description: "El miembro ha sido eliminado del equipo",
    });

    if (user) loadData(user.id);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-500';
      case 'editor': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in_progress': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completada';
      case 'in_progress': return 'En Progreso';
      default: return 'Pendiente';
    }
  };

  return {
    teamMembers,
    setTeamMembers,
    myTasks,
    setMyTasks,
    assignedTasks,
    setAssignedTasks,
    posts,
    setPosts,
    isInviteDialogOpen,
    setIsInviteDialogOpen,
    isTaskDialogOpen,
    setIsTaskDialogOpen,
    isLoading,
    setIsLoading,
    user,
    setUser,
    toast,
    inviteForm,
    setInviteForm,
    taskForm,
    setTaskForm,
    checkUser,
    loadData,
    handleInviteMember,
    handleAssignTask,
    handleUpdateTaskStatus,
    handleRemoveMember,
    getRoleColor,
    getStatusColor,
    getStatusText,
  };
}

export type TeamCollaboration = ReturnType<typeof useTeamCollaboration>;
