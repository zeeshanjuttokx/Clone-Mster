export interface AppDefinition {
  id: string;
  name: string;
  url: string;
  icon: string;
  color: string;
}

export interface ClonedApp {
  id: string;
  baseAppId: string;
  customName: string;
  createdAt: number;
  colorTint: string;
  customUrl?: string;
  customIcon?: string;
}
