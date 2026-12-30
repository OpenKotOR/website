// Application configuration types
export interface AppConfig {
  inviteUrl: string;
  githubUrl: string;
  docsUrl: string;
}

// Discord server counts
export interface DiscordData {
  online: number | null;
  memberCount: number | null;
  isLoading: boolean;
  error: string | null;
}

// Theme types
export interface Theme {
  mode: 'light' | 'dark' | 'auto';
  primaryColor: string;
  secondaryColor: string;
}

// Application state types
export interface AppState {
  config: AppConfig;
  discord: DiscordData;
  theme: Theme;
  isLoading: boolean;
  error: string | null;
}

// Action types for reducer
export type AppAction =
  | { type: 'SET_DISCORD_DATA'; payload: Partial<DiscordData> }
  | { type: 'SET_THEME'; payload: Partial<Theme> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET_DISCORD_DATA' };

// Context types
export interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  updateTheme: (theme: Partial<Theme>) => void;
  refreshDiscordData: () => Promise<void>;
}
