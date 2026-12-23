import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Loader2, Users } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrandLogo } from "@/components/site/BrandLogo";
import { usePageMeta } from "@/hooks/use-page-meta";
import { forgetInvite, isInviteToken, rememberInvite } from "@/lib/pending-invite";
import { roleLabel } from "@/lib/team-roles";

interface InviteInfo {
  found: boolean;
  owner_name?: string;
  role?: string;
  status?: string;
  member_email?: string;
  for_me?: boolean;
  is_owner?: boolean;
}

export default function TeamInvite() {
  usePageMeta({ title: "Invitación a un equipo — AI Content Lab", noindex: true });
  const { token } = useParams();
  const navigate = useNavigate();
  const valid = isInviteToken(token);

  const session = useQuery({
    queryKey: ["invite-session"],
    queryFn: async () => (await supabase.auth.getSession()).data.session,
  });
  const signedIn = !!session.data;

  useEffect(() => {
    if (valid && session.isSuccess && !signedIn) rememberInvite(token);
  }, [valid, session.isSuccess, signedIn, token]);

  const info = useQuery({
    queryKey: ["team-invite", token],
    enabled: valid && signedIn,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("team_invite_info", { _token: token as string });
      if (error) throw error;
      return data as unknown as InviteInfo;
    },
  });

  const accept = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.rpc("accept_team_invite", { _token: token as string });
      const result = data as { success?: boolean; error?: string } | null;
      if (error || !result?.success) throw new Error(result?.error || "No se pudo aceptar la invitación");
    },
    onSuccess: () => {
      forgetInvite();
      toast.success("Ya eres parte del equipo");
      navigate("/equipos");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const dismiss = () => {
    forgetInvite();
    navigate("/");
  };

  let body: React.ReactNode;
  if (!valid) {
    body = <p className="text-sm text-muted-foreground">Este enlace de invitación no es válido.</p>;
  } else if (session.isLoading || (signedIn && info.isLoading)) {
    body = <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" aria-label="Cargando" />;
  } else if (!signedIn) {
    body = (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Inicia sesión o crea tu cuenta con el correo al que te invitaron. Al entrar volverás aquí para aceptar.</p>
        <Button asChild className="w-full"><Link to="/auth">Iniciar sesión</Link></Button>
        <Button asChild variant="outline" className="w-full"><Link to="/register">Crear cuenta</Link></Button>
      </div>
    );
  } else if (info.isError || !info.data?.found) {
    body = <p className="text-sm text-muted-foreground">La invitación no existe o fue eliminada.</p>;
  } else if (info.data.is_owner) {
    body = <p className="text-sm text-muted-foreground">Esta es una invitación que creaste tú. Envía el enlace a la persona invitada.</p>;
  } else if (info.data.status !== "pending") {
    body = <p className="text-sm text-muted-foreground">Esta invitación ya fue usada.</p>;
  } else if (!info.data.for_me) {
    body = (
      <p className="text-sm text-muted-foreground">
        Esta invitación es para <strong>{info.data.member_email}</strong>. Cierra sesión y entra con ese correo para aceptarla.
      </p>
    );
  } else {
    body = (
      <div className="space-y-3">
        <p className="text-sm">
          <strong>{info.data.owner_name}</strong> te invita a su equipo como <strong>{roleLabel(info.data.role ?? "")}</strong>.
        </p>
        <Button className="w-full" disabled={accept.isPending} onClick={() => accept.mutate()}>Aceptar invitación</Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
          <BrandLogo />
          <CardTitle className="mt-4 flex items-center gap-2"><Users className="h-5 w-5 text-primary" />Invitación a un equipo</CardTitle>
          <CardDescription>Colabora en el calendario de contenidos de otra cuenta.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-center">
          {body}
          {signedIn && <Button variant="ghost" className="w-full" onClick={dismiss}>Ir al inicio</Button>}
        </CardContent>
      </Card>
    </div>
  );
}
