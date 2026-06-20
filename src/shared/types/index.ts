export interface FastFlag {
  key: string;
  value: string | number | boolean;
  category: string;
  description?: string;
  recommended?: boolean;
}

export interface Modification {
  id: string;
  name: string;
  type: 'font' | 'cursor' | 'sound' | 'texture' | 'ui';
  enabled: boolean;
  path: string;
  createdAt: Date;
}

export interface Plugin {
  id: string;
  name: string;
  version: string;
  enabled: boolean;
  manifest: PluginManifest;
}

export interface PluginManifest {
  name: string;
  version: string;
  description?: string;
  author?: string;
  permissions?: string[];
}

export interface Profile {
  id: string;
  name: string;
  description?: string;
  settings: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  autoLaunch: boolean;
  startMinimized: boolean;
  language: string;
  notifications: boolean;
}
