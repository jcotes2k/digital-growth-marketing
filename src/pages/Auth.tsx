import { usePageMeta } from "@/hooks/use-page-meta";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { ForgotPasswordDialog } from "@/components/ForgotPasswordDialog";
import { BrandLogo } from "@/components/site/BrandLogo";
import { afterAuthPath } from "@/lib/pending-invite";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";

export default function Auth() {
  usePageMeta({ title: "Iniciar sesión — AI Content Lab", noindex: true });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { tr } = useI18n();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate(afterAuthPath());
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        navigate(afterAuthPath());
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      toast({
        title: "¡Bienvenido!",
        description: "Has iniciado sesión correctamente.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error.message || "Error al iniciar sesión",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-2 flex justify-end"><LanguageSwitcher /></div>
        <div className="text-center mb-8">
          <Link to="/" aria-label="AI Content Lab, inicio" className="mb-6 inline-block">
            <BrandLogo size="lg" />
          </Link>
          <h1 className="text-4xl font-bold mb-2">{tr("Iniciar Sesión")}</h1>
          <p className="text-muted-foreground">
            {tr("Accede a tu cuenta para continuar")}
          </p>
        </div>

        <div className="bg-card rounded-lg shadow-xl p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">{tr("Correo Electrónico")}</Label>
              <Input
                id="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">{tr("Contraseña")}</Label>
                <ForgotPasswordDialog />
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {tr("Iniciando sesión...")}
                </>
              ) : (
                tr("Iniciar Sesión")
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">{tr("¿No tienes una cuenta? ")}</span>
            <Link to="/register" className="text-primary hover:underline font-medium">
              {tr("Regístrate aquí")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
