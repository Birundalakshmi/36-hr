export interface User {
  id: string;
  name: string;
  email: string;
  role: 'agent' | 'contractor';
  phone?: string;
  company?: string;
}

export interface JobOrder {
  id: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  deadline: string;
  requirements: string[];
  status: 'open' | 'assigned' | 'in-progress' | 'completed' | 'cancelled';
  agentId: string;
  contractorId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  jobOrderId: string;
  contractorId: string;
  proposedBudget: number;
  coverLetter: string;
  estimatedDuration: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
}

export interface Invoice {
  id: string;
  jobOrderId: string;
  contractorId: string;
  amount: number;
  description: string;
  status: 'draft' | 'submitted' | 'approved' | 'paid' | 'rejected';
  submittedAt?: string;
  paidAt?: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}