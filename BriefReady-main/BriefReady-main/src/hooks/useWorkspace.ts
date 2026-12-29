import { useCallback, useEffect, useState } from 'react';
import {
  AnalysisResult,
  ClientQuestion,
  DeliverableCheckItem,
  EditableBrief,
  ExtractedItem,
} from '../types';
import { runDemoAnalysis } from '../utils/analysisEngine';

const STORAGE_KEY = 'briefready_workspace_v1';

interface WorkspaceState {
  inputText: string;
  analysis: AnalysisResult | null;
  savedAt: string | null;
}

export function useWorkspace() {
  const [inputText, setInputText] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Restore saved workspace if available on mount
  const [hasSavedWorkspace, setHasSavedWorkspace] = useState(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: WorkspaceState = JSON.parse(raw);
        if (parsed.analysis) {
          setInputText(parsed.inputText || '');
          setAnalysis(parsed.analysis);
          setSavedAt(parsed.savedAt || null);
          setHasSavedWorkspace(true);
        }
      }
    } catch {
      // Ignore corrupt storage
    }
  }, []);

  const analyze = useCallback((text?: string) => {
    const target = (text ?? inputText).trim();
    if (!target) return false;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = runDemoAnalysis(target);
      setInputText(target);
      setAnalysis(result);
      setIsAnalyzing(false);
    }, 550);
    return true;
  }, [inputText]);

  const saveWorkspace = useCallback(() => {
    const timestamp = new Date().toISOString();
    const payload: WorkspaceState = { inputText, analysis, savedAt: timestamp };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setSavedAt(timestamp);
    setHasSavedWorkspace(true);
  }, [inputText, analysis]);

  const restoreWorkspace = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed: WorkspaceState = JSON.parse(raw);
      setInputText(parsed.inputText || '');
      setAnalysis(parsed.analysis || null);
      setSavedAt(parsed.savedAt || null);
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetWorkspace = useCallback(() => {
    setInputText('');
    setAnalysis(null);
    setSavedAt(null);
    localStorage.removeItem(STORAGE_KEY);
    setHasSavedWorkspace(false);
  }, []);

  const startNewAnalysis = useCallback(() => {
    setAnalysis(null);
    setInputText('');
  }, []);

  const updateItem = useCallback((updated: ExtractedItem) => {
    setAnalysis((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((item) => (item.id === updated.id ? updated : item)),
          }
        : prev
    );
  }, []);

  const addItem = useCallback((newItem: ExtractedItem) => {
    setAnalysis((prev) => (prev ? { ...prev, items: [...prev.items, newItem] } : prev));
  }, []);

  const deleteItem = useCallback((id: string) => {
    setAnalysis((prev) =>
      prev ? { ...prev, items: prev.items.filter((item) => item.id !== id) } : prev
    );
  }, []);

  const updateBrief = useCallback((patch: Partial<EditableBrief>) => {
    setAnalysis((prev) => (prev ? { ...prev, brief: { ...prev.brief, ...patch } } : prev));
  }, []);

  const setChecklist = useCallback((updater: (items: DeliverableCheckItem[]) => DeliverableCheckItem[]) => {
    setAnalysis((prev) =>
      prev ? { ...prev, deliverablesChecklist: updater(prev.deliverablesChecklist) } : prev
    );
  }, []);

  const setQuestions = useCallback((updater: (items: ClientQuestion[]) => ClientQuestion[]) => {
    setAnalysis((prev) => (prev ? { ...prev, questions: updater(prev.questions) } : prev));
  }, []);

  return {
    inputText,
    setInputText,
    analysis,
    savedAt,
    hasSavedWorkspace,
    isAnalyzing,
    analyze,
    saveWorkspace,
    restoreWorkspace,
    resetWorkspace,
    startNewAnalysis,
    updateItem,
    addItem,
    deleteItem,
    updateBrief,
    setChecklist,
    setQuestions,
  };
}
