import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  LOCAL_STORAGE_KEY,
  THEME_STORAGE_KEY,
  createDefaultSettings,
  createEmptyResumeData,
} from '../constants/options';
import {
  generateId,
  hasAnyResumeContent,
  validateAndNormalizeImport,
} from '../utils/validation';

const ResumeContext = createContext(null);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      return {
        data: createEmptyResumeData(),
        settings: createDefaultSettings(),
      };
    }
    const parsed = JSON.parse(raw);
    return validateAndNormalizeImport(parsed);
  } catch {
    return {
      data: createEmptyResumeData(),
      settings: createDefaultSettings(),
    };
  }
}

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function reorderList(list, index, direction) {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= list.length) return list;
  const copy = [...list];
  const [moved] = copy.splice(index, 1);
  copy.splice(targetIndex, 0, moved);
  return copy;
}

export function ResumeProvider({ children }) {
  const initialState = useMemo(() => loadInitialState(), []);
  const [resumeData, setResumeData] = useState(initialState.data);
  const [settings, setSettings] = useState(initialState.settings);
  const [theme, setTheme] = useState(loadInitialTheme);
  const [lastSavedAt, setLastSavedAt] = useState(() => new Date());
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = generateId();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ data: resumeData, settings })
      );
      setLastSavedAt(new Date());
    } catch {
      // Ignore quota errors
    }
  }, [resumeData, settings]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updateSettings = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePersonal = useCallback((field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
  }, []);

  const updateSummary = useCallback((value) => {
    setResumeData((prev) => ({ ...prev, summary: value }));
  }, []);

  // Experience actions
  const addExperience = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: generateId(),
          company: '',
          role: '',
          location: '',
          startDate: '',
          endDate: '',
          isCurrent: false,
          bullets: [''],
        },
      ],
    }));
  }, []);

  const updateExperience = useCallback((id, patch) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const removeExperience = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  }, []);

  const moveExperience = useCallback((index, direction) => {
    setResumeData((prev) => ({
      ...prev,
      experience: reorderList(prev.experience, index, direction),
    }));
  }, []);

  // Education actions
  const addEducation = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: generateId(),
          institution: '',
          degree: '',
          field: '',
          graduationYear: '',
          gpa: '',
        },
      ],
    }));
  }, []);

  const updateEducation = useCallback((id, patch) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const removeEducation = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  }, []);

  const moveEducation = useCallback((index, direction) => {
    setResumeData((prev) => ({
      ...prev,
      education: reorderList(prev.education, index, direction),
    }));
  }, []);

  // Projects actions
  const addProject = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: generateId(),
          name: '',
          techStack: '',
          link: '',
          bullets: [''],
        },
      ],
    }));
  }, []);

  const updateProject = useCallback((id, patch) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const removeProject = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  }, []);

  const moveProject = useCallback((index, direction) => {
    setResumeData((prev) => ({
      ...prev,
      projects: reorderList(prev.projects, index, direction),
    }));
  }, []);

  // Skills actions
  const addSkillGroup = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: generateId(),
          category: '',
          items: [],
        },
      ],
    }));
  }, []);

  const updateSkillGroup = useCallback((id, patch) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const removeSkillGroup = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item.id !== id),
    }));
  }, []);

  const moveSkillGroup = useCallback((index, direction) => {
    setResumeData((prev) => ({
      ...prev,
      skills: reorderList(prev.skills, index, direction),
    }));
  }, []);

  // Certifications actions
  const addCertification = useCallback(() => {
    setResumeData((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: generateId(),
          title: '',
          issuer: '',
          year: '',
          link: '',
        },
      ],
    }));
  }, []);

  const updateCertification = useCallback((id, patch) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const removeCertification = useCallback((id) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((item) => item.id !== id),
    }));
  }, []);

  const moveCertification = useCallback((index, direction) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: reorderList(prev.certifications, index, direction),
    }));
  }, []);

  // Section ordering
  const moveSection = useCallback((index, direction) => {
    setResumeData((prev) => ({
      ...prev,
      sectionOrder: reorderList(prev.sectionOrder, index, direction),
    }));
  }, []);

  // Backup & Reset
  const exportJsonBackup = useCallback(() => {
    const payload = {
      app: 'ResuCraft',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: resumeData,
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const baseName = resumeData.personal.fullName
      ? resumeData.personal.fullName.trim().replace(/[^a-zA-Z0-9_-]+/g, '_')
      : 'ResuCraft';
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${baseName}_Backup.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    addToast('Resume JSON backup exported.');
  }, [resumeData, settings, addToast]);

  const importJsonBackup = useCallback(
    async (file) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const normalized = validateAndNormalizeImport(parsed);
        setResumeData(normalized.data);
        setSettings(normalized.settings);
        addToast('Resume backup imported successfully.');
      } catch (err) {
        addToast(
          err instanceof Error ? err.message : 'Unable to parse JSON backup file.',
          'error'
        );
      }
    },
    [addToast]
  );

  const resetAllData = useCallback(() => {
    setResumeData(createEmptyResumeData());
    setSettings((prev) => ({ ...createDefaultSettings(), template: prev.template }));
    addToast('All resume fields have been cleared.');
  }, [addToast]);

  const hasContent = useMemo(() => hasAnyResumeContent(resumeData), [resumeData]);

  const value = {
    resumeData,
    settings,
    theme,
    lastSavedAt,
    toasts,
    hasContent,
    addToast,
    dismissToast,
    toggleTheme,
    updateSettings,
    updatePersonal,
    updateSummary,
    addExperience,
    updateExperience,
    removeExperience,
    moveExperience,
    addEducation,
    updateEducation,
    removeEducation,
    moveEducation,
    addProject,
    updateProject,
    removeProject,
    moveProject,
    addSkillGroup,
    updateSkillGroup,
    removeSkillGroup,
    moveSkillGroup,
    addCertification,
    updateCertification,
    removeCertification,
    moveCertification,
    moveSection,
    exportJsonBackup,
    importJsonBackup,
    resetAllData,
  };

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return ctx;
}
