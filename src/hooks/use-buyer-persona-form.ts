import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BuyerPersona } from '@/types/buyer-persona';
import { BuyerPersonaCollection } from '@/types/buyer-persona-collection';
import { CompanyInfo } from '@/types/company-info';

export const tabs = [
  { id: 'demographics', title: 'Demografía', description: 'Información básica del persona' },
  { id: 'personality', title: 'Personalidad', description: 'Rasgos de personalidad' },
  { id: 'motivations', title: 'Motivaciones', description: 'Qué lo motiva y qué lo frena' },
  { id: 'channels', title: 'Canales', description: 'Canales de comunicación preferidos' },
  { id: 'business', title: 'Objetivos', description: 'Objetivos profesionales y de negocio' },
  { id: 'beliefs', title: 'Creencias', description: 'Creencias y comportamientos' },
  { id: 'influences', title: 'Influencias', description: 'Participantes en el proceso de compra' },
  { id: 'content', title: 'Contenido', description: 'Información y contenido preferido' },
  { id: 'preview', title: 'Vista Previa', description: 'Revisa tu buyer persona' },
];

export function useBuyerPersonaForm() {
  const [step, setStep] = useState<'company-info' | 'select-count' | 'create-personas' | 'preview-all'>('company-info');
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [activeTab, setActiveTab] = useState('demographics');
  const [showArchetypes, setShowArchetypes] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [collection, setCollection] = useState<BuyerPersonaCollection>({
    totalPersonas: 0,
    currentPersonaIndex: 0,
    personas: [],
    completed: []
  });
  
  const form = useForm<BuyerPersona>({
    defaultValues: {
      personaName: '',
      title: '',
      functionalArea: '',
      age: '',
      location: '',
      bio: '',
      personality: {
        extrovert: 5,
        thinking: 5,
        control: 5,
        practical: 5,
        conservative: 5,
      },
      preferredChannels: {
        traditionalMedia: false,
        onlineSocialMobile: false,
        emailPhone: false,
        referrals: false,
        faceToFacePhysical: false,
      },
      motivations: {
        incentive: '',
        fear: '',
        achievement: '',
        growth: '',
        power: '',
        social: '',
      },
      interests: '',
      goals: '',
      pains: '',
      quote: '',
      keyReasonToBuy: '',
      dealMaker: '',
      dealBreaker: '',
      businessObjectives: '',
      personalObjectives: '',
      workObjectives: '',
      buyingProcess: '',
      typicalBuyingProcess: '',
      productAcquisitionInfluence: '',
      interests_responsibilities: '',
      perceptions_beliefs: '',
      beliefs_influence_behavior: '',
      client_beliefs_affect_choices: '',
      decision_factors: '',
      value_consequences: '',
      unconscious_drivers: '',
      channels_used: '',
      social_networks: '',
      external_sources: '',
      main_participants: '',
      internal_external_influencers: '',
      decision_participant: '',
      participant_roles: '',
      approval_participant: '',
      trusted_info_sources: '',
      content_usage: '',
      content_affects_decision: '',
      content_types_sought: '',
      content_search_timing: '',
      info_acquisition_methods: '',
    },
  });

  const watchedData = form.watch();

  React.useEffect(() => {
    if (step === 'create-personas') {
      const updatedPersonas = [...collection.personas];
      updatedPersonas[collection.currentPersonaIndex] = watchedData as BuyerPersona;
      setCollection(prev => ({
        ...prev,
        personas: updatedPersonas
      }));
    }
  }, [watchedData, collection.currentPersonaIndex, step]);

  const handleCompanyInfoSubmit = (data: CompanyInfo) => {
    setCompanyInfo(data);
    setStep('select-count');
  };

  const handleCountSelected = (count: number) => {
    const initialPersonas = Array.from({ length: count }, () => ({
      personaName: '',
      title: '',
      functionalArea: '',
      age: '',
      location: '',
      bio: '',
      personality: {
        extrovert: 5,
        thinking: 5,
        control: 5,
        practical: 5,
        conservative: 5,
      },
      preferredChannels: {
        traditionalMedia: false,
        onlineSocialMobile: false,
        emailPhone: false,
        referrals: false,
        faceToFacePhysical: false,
      },
      motivations: {
        incentive: '',
        fear: '',
        achievement: '',
        growth: '',
        power: '',
        social: '',
      },
      interests: '',
      goals: '',
      pains: '',
      quote: '',
      keyReasonToBuy: '',
      dealMaker: '',
      dealBreaker: '',
      businessObjectives: '',
      personalObjectives: '',
      workObjectives: '',
      buyingProcess: '',
      typicalBuyingProcess: '',
      productAcquisitionInfluence: '',
      interests_responsibilities: '',
      perceptions_beliefs: '',
      beliefs_influence_behavior: '',
      client_beliefs_affect_choices: '',
      decision_factors: '',
      value_consequences: '',
      unconscious_drivers: '',
      channels_used: '',
      social_networks: '',
      external_sources: '',
      main_participants: '',
      internal_external_influencers: '',
      decision_participant: '',
      participant_roles: '',
      approval_participant: '',
      trusted_info_sources: '',
      content_usage: '',
      content_affects_decision: '',
      content_types_sought: '',
      content_search_timing: '',
      info_acquisition_methods: '',
    } as BuyerPersona));

    setCollection({
      totalPersonas: count,
      currentPersonaIndex: 0,
      personas: initialPersonas,
      completed: new Array(count).fill(false)
    });

    form.reset(initialPersonas[0]);
    setStep('create-personas');
  };

  const handlePersonaNavigation = (direction: 'next' | 'prev') => {
    const newIndex = direction === 'next' 
      ? Math.min(collection.currentPersonaIndex + 1, collection.totalPersonas - 1)
      : Math.max(collection.currentPersonaIndex - 1, 0);
    
    setCollection(prev => ({
      ...prev,
      currentPersonaIndex: newIndex
    }));
    
    form.reset(collection.personas[newIndex]);
    setActiveTab('demographics');
  };

  const markPersonaComplete = () => {
    const updatedCompleted = [...collection.completed];
    updatedCompleted[collection.currentPersonaIndex] = true;
    
    setCollection(prev => ({
      ...prev,
      completed: updatedCompleted
    }));

    // Si hay más personas, ir a la siguiente
    if (collection.currentPersonaIndex < collection.totalPersonas - 1) {
      handlePersonaNavigation('next');
    } else {
      // Si es la última persona, ir a vista previa
      setStep('preview-all');
    }
  };

  const currentTabIndex = tabs.findIndex(tab => tab.id === activeTab);
  const progress = ((currentTabIndex + 1) / tabs.length) * 100;

  const onNext = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
    }
  };

  const onPrev = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1].id);
    }
  };

  return {
    step,
    setStep,
    companyInfo,
    setCompanyInfo,
    activeTab,
    setActiveTab,
    showArchetypes,
    setShowArchetypes,
    showAIAssistant,
    setShowAIAssistant,
    collection,
    setCollection,
    form,
    watchedData,
    handleCompanyInfoSubmit,
    handleCountSelected,
    handlePersonaNavigation,
    markPersonaComplete,
    currentTabIndex,
    progress,
    onNext,
    onPrev,
  };
}

export type BuyerPersonaFormState = ReturnType<typeof useBuyerPersonaForm>;
