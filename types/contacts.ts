export interface Contact {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    isClient: boolean;
    isProvider: boolean;
    salesStage?: string | null;
  }
