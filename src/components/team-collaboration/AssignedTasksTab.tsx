import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ListTodo } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';

export const AssignedTasksTab = ({ s }: { s: TeamCollaboration }) => {
  const {
    assignedTasks,
    getStatusColor,
    getStatusText,
  } = s;

  return (
    <>
      <TabsContent value="assigned" className="space-y-4">
        {assignedTasks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <ListTodo className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No has asignado tareas todavía</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {assignedTasks.map((task) => (
              <Card key={task.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle>{task.post?.title}</CardTitle>
                      <CardDescription>
                        <Badge variant="outline" className="mr-2">{task.post?.platform}</Badge>
                        {task.due_date && `Vence: ${task.due_date}`}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(task.status)}>
                      {getStatusText(task.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {task.notes && (
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm">{task.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </>
  );
};
