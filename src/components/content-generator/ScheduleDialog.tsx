import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Loader2, Calendar as CalendarIcon, CalendarPlus } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { ContentGenerator } from '@/hooks/use-content-generator';

export const ScheduleDialog = ({ g }: { g: ContentGenerator }) => {
  const { scheduleDialogOpen, setScheduleDialogOpen, variantToSchedule, scheduleDate, setScheduleDate, scheduleTime, setScheduleTime, schedulePlatform, setSchedulePlatform, isScheduling, scheduleToCalendar } = g;

  return (
    <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Programar Publicación</DialogTitle>
          <DialogDescription>
            Selecciona fecha, hora y plataforma para esta publicación
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {variantToSchedule && (
            <div className="bg-muted p-3 rounded-lg">
              <p className="text-sm font-medium mb-1">{variantToSchedule.style}</p>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {variantToSchedule.content}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">Fecha de publicación</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !scheduleDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {scheduleDate ? format(scheduleDate, 'PPP', { locale: es }) : <span>Selecciona una fecha</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={scheduleDate}
                  onSelect={setScheduleDate}
                  initialFocus
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  locale={es}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Hora de publicación</label>
            <Input
              type="time"
              value={scheduleTime}
              onChange={(e) => setScheduleTime(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Plataforma</label>
            <Select value={schedulePlatform} onValueChange={setSchedulePlatform}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona la plataforma" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Instagram">Instagram</SelectItem>
                <SelectItem value="Facebook">Facebook</SelectItem>
                <SelectItem value="Twitter">Twitter/X</SelectItem>
                <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                <SelectItem value="TikTok">TikTok</SelectItem>
                <SelectItem value="YouTube">YouTube</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setScheduleDialogOpen(false)}
            className="flex-1"
            disabled={isScheduling}
          >
            Cancelar
          </Button>
          <Button
            onClick={scheduleToCalendar}
            className="flex-1"
            disabled={isScheduling || !scheduleDate || !schedulePlatform}
          >
            {isScheduling ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Programando...
              </>
            ) : (
              <>
                <CalendarPlus className="mr-2 h-4 w-4" />
                Programar
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
