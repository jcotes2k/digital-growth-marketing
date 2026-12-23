import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Bell, Check, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";

interface Notification {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  type: string;
  read_at: string | null;
  created_at: string;
}

export const NotificationCenter = () => {
  const [items, setItems] = useState<Notification[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const { tr } = useI18n();

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setUserId(user.id);
      const { data } = await supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(20);
      if (data) setItems(data as Notification[]);
    })();
  }, []);

  useEffect(() => {
    if (!userId) return;
    const ch = supabase.channel("notif").on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, (p) => {
      setItems(prev => [p.new as Notification, ...prev]);
    }).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [userId]);

  const unread = items.filter(i => !i.read_at).length;

  const markRead = async (id: string) => {
    await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("id", id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, read_at: new Date().toISOString() } : i));
  };

  const markAllRead = async () => {
    if (!userId) return;
    await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", userId).is("read_at", null);
    setItems(prev => prev.map(i => ({ ...i, read_at: i.read_at || new Date().toISOString() })));
  };

  const remove = async (id: string) => {
    await supabase.from("notifications").delete().eq("id", id);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  if (!userId) return null;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={tr("Notificaciones")}>
          <Bell className="h-5 w-5" />
          {unread > 0 && <Badge className="absolute -top-1 -right-1 h-5 min-w-5 p-0 flex items-center justify-center text-xs">{unread}</Badge>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between p-3 border-b">
          <span className="font-semibold">{tr("Notificaciones")}</span>
          {unread > 0 && <Button variant="ghost" size="sm" onClick={markAllRead}>{tr("Marcar todas")}</Button>}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {items.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">{tr("No hay notificaciones")}</div>
          ) : items.map(n => (
            <div key={n.id} className={`p-3 border-b flex gap-2 items-start ${n.read_at ? "opacity-60" : "bg-muted/30"}`}>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">
                  {n.link?.startsWith("/") ? <Link to={n.link} className="underline-offset-2 hover:underline" onClick={() => markRead(n.id)}>{n.title}</Link> : n.title}
                </div>
                {n.body && <div className="text-xs text-muted-foreground mt-0.5">{n.body}</div>}
                <div className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(new Date(n.created_at), { locale: es, addSuffix: true })}</div>
              </div>
              <div className="flex flex-col gap-1">
                {!n.read_at && <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => markRead(n.id)}><Check className="h-3 w-3" /></Button>}
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => remove(n.id)}><X className="h-3 w-3" /></Button>
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
