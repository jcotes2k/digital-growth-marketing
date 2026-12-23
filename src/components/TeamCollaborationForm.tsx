import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, ListTodo, Share2 } from 'lucide-react';
import { useTeamCollaboration } from '@/hooks/use-team-collaboration';
import { AssignedTasksTab } from '@/components/team-collaboration/AssignedTasksTab';
import { MyTasksTab } from '@/components/team-collaboration/MyTasksTab';
import { TeamHeader } from '@/components/team-collaboration/TeamHeader';
import { TeamTab } from '@/components/team-collaboration/TeamTab';
import { SharedTab } from '@/components/team-collaboration/SharedTab';

export default function TeamCollaborationForm() {
  const s = useTeamCollaboration();
  const {
    teamMembers,
    myTasks,
    assignedTasks,
    memberships,
  } = s;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <TeamHeader s={s} />

        <Tabs defaultValue="team" className="w-full">
          <TabsList className="grid h-auto w-full grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="team">
              <Users className="mr-2 h-4 w-4" />
              Equipo ({teamMembers.length})
            </TabsTrigger>
            <TabsTrigger value="my-tasks">
              <ListTodo className="mr-2 h-4 w-4" />
              Mis Tareas ({myTasks.length})
            </TabsTrigger>
            <TabsTrigger value="assigned">
              Tareas Asignadas ({assignedTasks.length})
            </TabsTrigger>
            <TabsTrigger value="shared">
              <Share2 className="mr-2 h-4 w-4" />
              Compartido conmigo ({memberships.length})
            </TabsTrigger>
          </TabsList>

          <TeamTab s={s} />

          <MyTasksTab s={s} />

          <AssignedTasksTab s={s} />

          <SharedTab s={s} />
        </Tabs>
      </div>
    </div>
  );
}