export type Screen = 'SPLASH' | 'ONBOARDING' | 'TIMER' | 'ACTIVE_SESSION' | 'STATISTICS' | 'SETTINGS';

export interface FocusSession {
  id: string;
  startTime: number;
  endTime: number;
  duration: number; // in minutes
  category: string;
}

export interface AppState {
  currentScreen: Screen;
  permissionsGranted: boolean;
  focusTime: number; // current focus time in minutes
  sessions: FocusSession[];
}
