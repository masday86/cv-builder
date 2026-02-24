import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CVLanguage {
  id: string;
  nama: string;
  level: string;
}

export interface CVEducation {
  id: string;
  institusi: string;
  jurusan: string;
  mulai: string;
  selesai: string;
  deskripsi?: string;
}

export interface CVExperience {
  id: string;
  perusahaan: string;
  posisi: string;
  mulai: string;
  selesai: string;
  deskripsi: string;
}

export interface CVSkill {
  id: string;
  nama: string;
}

export interface CVCertification {
  id: string;
  nama: string;
  penerbit: string;
  tahun: string;
  deskripsi?: string;
}

export interface CVData {
  namaLengkap: string;
  email: string;
  phone: string;
  alamat: string;
  linkedin: string;
  foto: string; // base64 string
  summary: string;
  bahasa: CVLanguage[];
  pendidikan: CVEducation[];
  pengalaman: CVExperience[];
  sertifikasi: CVCertification[];
  skills: CVSkill[];
  
  // UI Settings
  template: 'modern' | 'classic' | 'harvard' | 'executive' | 'minimalist' | 'sidebar';
  resumeLanguage: 'id' | 'en';
}

interface CVStore extends CVData {
  updateField: <K extends keyof CVData>(field: K, value: CVData[K]) => void;
  updateArrayItem: <K extends keyof CVData, T>(field: K, id: string, value: Partial<T>) => void;
  addArrayItem: <K extends keyof Pick<CVData, 'bahasa' | 'pendidikan' | 'pengalaman' | 'sertifikasi' | 'skills'>>(field: K, item: any) => void;
  removeArrayItem: <K extends keyof Pick<CVData, 'bahasa' | 'pendidikan' | 'pengalaman' | 'sertifikasi' | 'skills'>>(field: K, id: string) => void;
  reorderArrayItem: <K extends keyof Pick<CVData, 'bahasa' | 'pendidikan' | 'pengalaman' | 'sertifikasi' | 'skills'>>(field: K, startIndex: number, endIndex: number) => void;
  resetToDefault: () => void;
}

const defaultState: CVData = {
  namaLengkap: "",
  email: "",
  phone: "",
  alamat: "",
  linkedin: "",
  foto: "",
  summary: "",
  bahasa: [

  ],
  pendidikan: [
  ],
  pengalaman: [

  ],
  sertifikasi: [],
  skills: [

  ],
  template: 'harvard',
  resumeLanguage: 'en',
};

export const useCVStore = create<CVStore>()(
  persist(
    (set) => ({
      ...defaultState,
      updateField: (field, value) => set({ [field]: value }),
      updateArrayItem: (field, id, value) => set((state) => {
        const array = state[field] as any[];
        return {
          [field]: array.map((item) => item.id === id ? { ...item, ...value } : item)
        };
      }),
      addArrayItem: (field, item) => set((state) => ({
        [field]: [...(state[field] as any[]), item]
      })),
      removeArrayItem: (field, id) => set((state) => ({
        [field]: (state[field] as any[]).filter((item) => item.id !== id)
      })),
      reorderArrayItem: (field, startIndex, endIndex) => set((state) => {
        const array = [...(state[field] as any[])];
        const [removed] = array.splice(startIndex, 1);
        array.splice(endIndex, 0, removed);
        return { [field]: array };
      }),
      resetToDefault: () => set(defaultState),
    }),
    {
      name: 'cv-builder-storage',
    }
  )
);
