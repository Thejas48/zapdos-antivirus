export type View = 'dashboard' | 'scan' | 'settings' | 'updates' | 'history' | 'quarantine';

export type ScanStatus = 'idle' | 'scanning' | 'complete' | 'error' | 'analyzing';

export interface Threat {
  id: string;
  name: string;
  type: 'Malware' | 'Adware' | 'Trojan' | 'PUP' | 'Spyware' | 'Ransomware' | 'Script';
  path: string;
  status: 'detected' | 'quarantined' | 'removed';
  explanation: string;
}

export interface ScanResult {
    id: string;
    date: Date;
    fileName: string;
    threatFound: Threat | null;
}

export interface GeminiThreatAnalysis {
    isThreat: boolean;
    threatName: string;
    threatType: 'Malware' | 'Adware' | 'Trojan' | 'PUP' | 'Spyware' | 'Ransomware' | 'Script';
    explanation: string;
}