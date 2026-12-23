import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ListTodo, CheckCircle, Clock } from 'lucide-react';
import { type TeamCollaboration } from '@/hooks/use-team-collaboration';

export const MyTasksTab = ({ s }: { s: TeamCollaboration }) => {
  const {
    myTasks,
    handleUpdateTaskStatus,
    getStatusColor,
    getStatusText,
  } = s;

  return (
    <>
      <TabsContent value="my-tasks" className="space-y-4">
        {myTasks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <ListTodo className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No tienes tareas asignadas</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {myTasks.map((task) => (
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
                <CardContent className="space-y-3">
                  {task.notes && (
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm">{task.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {task.status !== 'in_progress' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateTaskStatus(task.id, 'in_progress')}
                      >
                        <Clock className="mr-2 h-4 w-4" />
                        En Progreso
                      </Button>
                    )}
                    {task.status !== 'completed' && (
                      <Button
                        size="sm"
                        onClick={() => handleUpdateTaskStatus(task.id, 'completed')}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Completar
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </>
  );
};
