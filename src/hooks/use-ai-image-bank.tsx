import { useState } from 'react';
import { Image, Sparkles, Camera, Palette, Lightbulb, Instagram, Facebook, Linkedin, Twitter, Youtube } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { AIImage, ImageStyle, SocialMediaPlatform, SocialMediaFormat, InfographicStyle, InfographicOrientation, PLATFORM_FORMATS, PLATFORM_LABELS } from '@/types/ai-image';

export function useAIImageBank() {
  // Basic generation state
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<ImageStyle>('fotografia');
  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState<AIImage[]>([]);
  
  // Edit state
  const [editingImage, setEditingImage] = useState<AIImage | null>(null);
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  
  // Platform-specific state
  const [selectedPlatform, setSelectedPlatform] = useState<SocialMediaPlatform>('instagram');
  const [selectedFormat, setSelectedFormat] = useState<SocialMediaFormat>(PLATFORM_FORMATS.instagram[0]);
  const [platformPrompt, setPlatformPrompt] = useState('');
  
  // Multi-platform state
  const [multiPlatforms, setMultiPlatforms] = useState<SocialMediaPlatform[]>(['instagram', 'facebook', 'linkedin']);
  const [multiPrompt, setMultiPrompt] = useState('');
  const [isGeneratingMulti, setIsGeneratingMulti] = useState(false);
  const [multiProgress, setMultiProgress] = useState({ current: 0, total: 0 });
  
  // Infographic state
  const [infographicTitle, setInfographicTitle] = useState('');
  const [infographicPoints, setInfographicPoints] = useState<string[]>(['', '', '']);
  const [infographicStyle, setInfographicStyle] = useState<InfographicStyle>('modern');
  const [infographicOrientation, setInfographicOrientation] = useState<InfographicOrientation>('vertical');
  const [isGeneratingInfographic, setIsGeneratingInfographic] = useState(false);
  
  const { toast } = useToast();

  const styleOptions = [
    { value: 'fotografia', label: 'Fotografía', icon: Camera, desc: 'Imágenes realistas' },
    { value: 'ilustracion', label: 'Ilustración', icon: Palette, desc: 'Arte digital' },
    { value: 'minimalista', label: 'Minimalista', icon: Lightbulb, desc: 'Diseño limpio' },
    { value: 'abstracto', label: 'Abstracto', icon: Sparkles, desc: 'Arte creativo' },
    { value: 'corporativo', label: 'Corporativo', icon: Image, desc: 'Profesional' },
    { value: 'creativo', label: 'Creativo', icon: Palette, desc: 'Innovador' }
  ];

  const platformIcons: Record<SocialMediaPlatform, React.ReactNode> = {
    instagram: <Instagram className="h-4 w-4" />,
    facebook: <Facebook className="h-4 w-4" />,
    linkedin: <Linkedin className="h-4 w-4" />,
    twitter: <Twitter className="h-4 w-4" />,
    tiktok: <span className="text-xs font-bold">TT</span>,
    youtube: <Youtube className="h-4 w-4" />,
    pinterest: <span className="text-xs font-bold">P</span>,
  };

  // Basic image generation
  const generateImage = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt requerido",
        description: "Por favor describe la imagen que deseas generar",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('image-generator', {
        body: { prompt: prompt.trim(), style }
      });

      if (error) throw error;

      const newImage: AIImage = {
        id: crypto.randomUUID(),
        prompt: data.prompt,
        imageUrl: data.imageUrl,
        style,
        createdAt: new Date()
      };

      setImages(prev => [newImage, ...prev]);
      toast({ title: "Imagen generada", description: "Tu imagen ha sido creada exitosamente" });
      setPrompt('');
    } catch (error) {
      console.error('Error generating image:', error);
      toast({
        title: "Error",
        description: "No se pudo generar la imagen. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Platform-specific generation
  const generatePlatformImage = async () => {
    if (!platformPrompt.trim()) {
      toast({
        title: "Prompt requerido",
        description: "Por favor describe la imagen que deseas generar",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('image-generator', {
        body: { 
          prompt: platformPrompt.trim(), 
          style,
          platform: selectedPlatform,
          formatType: selectedFormat.formatType,
          width: selectedFormat.width,
          height: selectedFormat.height,
          aspectRatio: selectedFormat.aspectRatio
        }
      });

      if (error) throw error;

      const newImage: AIImage = {
        id: crypto.randomUUID(),
        prompt: data.prompt,
        imageUrl: data.imageUrl,
        style,
        platform: selectedPlatform,
        formatType: selectedFormat.formatType,
        width: selectedFormat.width,
        height: selectedFormat.height,
        createdAt: new Date()
      };

      setImages(prev => [newImage, ...prev]);
      toast({ 
        title: "Imagen generada", 
        description: `Imagen para ${PLATFORM_LABELS[selectedPlatform]} creada exitosamente` 
      });
      setPlatformPrompt('');
    } catch (error) {
      console.error('Error generating image:', error);
      toast({
        title: "Error",
        description: "No se pudo generar la imagen. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Multi-platform generation
  const generateMultiPlatformImages = async () => {
    if (!multiPrompt.trim()) {
      toast({
        title: "Prompt requerido",
        description: "Por favor describe la imagen que deseas generar",
        variant: "destructive"
      });
      return;
    }

    if (multiPlatforms.length === 0) {
      toast({
        title: "Selecciona redes",
        description: "Por favor selecciona al menos una red social",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingMulti(true);
    setMultiProgress({ current: 0, total: multiPlatforms.length });

    const newImages: AIImage[] = [];

    for (let i = 0; i < multiPlatforms.length; i++) {
      const platform = multiPlatforms[i];
      const format = PLATFORM_FORMATS[platform][0]; // Use default format for each platform
      
      setMultiProgress({ current: i + 1, total: multiPlatforms.length });

      try {
        const { data, error } = await supabase.functions.invoke('image-generator', {
          body: { 
            prompt: multiPrompt.trim(), 
            style,
            platform,
            formatType: format.formatType,
            width: format.width,
            height: format.height,
            aspectRatio: format.aspectRatio
          }
        });

        if (error) throw error;

        newImages.push({
          id: crypto.randomUUID(),
          prompt: data.prompt,
          imageUrl: data.imageUrl,
          style,
          platform,
          formatType: format.formatType,
          width: format.width,
          height: format.height,
          createdAt: new Date()
        });
      } catch (error) {
        console.error(`Error generating image for ${platform}:`, error);
      }
    }

    setImages(prev => [...newImages, ...prev]);
    toast({ 
      title: "Imágenes generadas", 
      description: `${newImages.length} imágenes creadas para tus redes sociales` 
    });
    setMultiPrompt('');
    setIsGeneratingMulti(false);
  };

  // Infographic generation
  const generateInfographic = async () => {
    if (!infographicTitle.trim()) {
      toast({
        title: "Título requerido",
        description: "Por favor ingresa un título para la infografía",
        variant: "destructive"
      });
      return;
    }

    const validPoints = infographicPoints.filter(p => p.trim());
    if (validPoints.length < 2) {
      toast({
        title: "Puntos requeridos",
        description: "Por favor ingresa al menos 2 puntos clave",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingInfographic(true);
    try {
      const { data, error } = await supabase.functions.invoke('infographic-generator', {
        body: { 
          title: infographicTitle.trim(),
          points: validPoints,
          style: infographicStyle,
          orientation: infographicOrientation
        }
      });

      if (error) throw error;

      const newImage: AIImage = {
        id: crypto.randomUUID(),
        prompt: `Infografía: ${infographicTitle}`,
        imageUrl: data.imageUrl,
        isInfographic: true,
        createdAt: new Date()
      };

      setImages(prev => [newImage, ...prev]);
      toast({ title: "Infografía generada", description: "Tu infografía ha sido creada exitosamente" });
      setInfographicTitle('');
      setInfographicPoints(['', '', '']);
    } catch (error) {
      console.error('Error generating infographic:', error);
      toast({
        title: "Error",
        description: "No se pudo generar la infografía. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsGeneratingInfographic(false);
    }
  };

  // Edit image
  const editImage = async () => {
    if (!editingImage || !editPrompt.trim()) {
      toast({
        title: "Instrucción requerida",
        description: "Por favor describe cómo quieres editar la imagen",
        variant: "destructive"
      });
      return;
    }

    setIsEditing(true);
    try {
      const { data, error } = await supabase.functions.invoke('image-editor', {
        body: { imageUrl: editingImage.imageUrl, editPrompt: editPrompt.trim() }
      });

      if (error) throw error;

      const editedImage: AIImage = {
        id: crypto.randomUUID(),
        prompt: `[Editado] ${editPrompt}`,
        imageUrl: data.imageUrl,
        style: editingImage.style,
        createdAt: new Date()
      };

      setImages(prev => [editedImage, ...prev]);
      toast({ title: "Imagen editada", description: "Tu imagen ha sido modificada exitosamente" });
      setEditingImage(null);
      setEditPrompt('');
    } catch (error) {
      console.error('Error editing image:', error);
      toast({
        title: "Error",
        description: "No se pudo editar la imagen. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsEditing(false);
    }
  };

  // Utility functions
  const downloadImage = async (image: AIImage) => {
    try {
      const response = await fetch(image.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const suffix = image.platform ? `-${image.platform}` : '';
      a.download = `ai-image${suffix}-${image.id.slice(0, 8)}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast({ title: "Descargada", description: "Imagen descargada exitosamente" });
    } catch (error) {
      console.error('Error downloading image:', error);
      toast({ title: "Error", description: "No se pudo descargar la imagen", variant: "destructive" });
    }
  };

  const copyImageUrl = async (imageUrl: string) => {
    try {
      await navigator.clipboard.writeText(imageUrl);
      toast({ title: "URL copiada", description: "URL de la imagen copiada al portapapeles" });
    } catch (error) {
      toast({ title: "Error", description: "No se pudo copiar la URL", variant: "destructive" });
    }
  };

  const deleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
    toast({ title: "Eliminada", description: "Imagen eliminada del banco" });
  };

  const toggleMultiPlatform = (platform: SocialMediaPlatform) => {
    setMultiPlatforms(prev => 
      prev.includes(platform) 
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const addInfographicPoint = () => {
    if (infographicPoints.length < 6) {
      setInfographicPoints([...infographicPoints, '']);
    }
  };

  const removeInfographicPoint = (index: number) => {
    if (infographicPoints.length > 2) {
      setInfographicPoints(infographicPoints.filter((_, i) => i !== index));
    }
  };

  const updateInfographicPoint = (index: number, value: string) => {
    const updated = [...infographicPoints];
    updated[index] = value;
    setInfographicPoints(updated);
  };

  const promptExamples = [
    "Un paisaje de montañas al atardecer con colores cálidos",
    "Oficina moderna y minimalista con luz natural",
    "Equipo de trabajo diverso colaborando en una reunión"
  ];

  const editExamples = [
    "Hazlo más colorido",
    "Añade un atardecer",
    "Cambia el fondo",
    "Más minimalista"
  ];

  return {
    prompt,
    setPrompt,
    style,
    setStyle,
    isGenerating,
    setIsGenerating,
    images,
    setImages,
    editingImage,
    setEditingImage,
    editPrompt,
    setEditPrompt,
    isEditing,
    setIsEditing,
    selectedPlatform,
    setSelectedPlatform,
    selectedFormat,
    setSelectedFormat,
    platformPrompt,
    setPlatformPrompt,
    multiPlatforms,
    setMultiPlatforms,
    multiPrompt,
    setMultiPrompt,
    isGeneratingMulti,
    setIsGeneratingMulti,
    multiProgress,
    setMultiProgress,
    infographicTitle,
    setInfographicTitle,
    infographicPoints,
    setInfographicPoints,
    infographicStyle,
    setInfographicStyle,
    infographicOrientation,
    setInfographicOrientation,
    isGeneratingInfographic,
    setIsGeneratingInfographic,
    toast,
    styleOptions,
    platformIcons,
    generateImage,
    generatePlatformImage,
    generateMultiPlatformImages,
    generateInfographic,
    editImage,
    downloadImage,
    copyImageUrl,
    deleteImage,
    toggleMultiPlatform,
    addInfographicPoint,
    removeInfographicPoint,
    updateInfographicPoint,
    promptExamples,
    editExamples,
  };
}

export type AIImageBank = ReturnType<typeof useAIImageBank>;
