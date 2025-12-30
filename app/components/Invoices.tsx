'use client';

import { useState } from 'react';
import { Plus, FileText, DollarSign, Calendar, Trash2 } from 'lucide-react';
import { Invoice, InvoiceItem, JobOrder } from '../types';

interface InvoicesProps {
  invoices: Invoice[];
  jobs: JobOrder[];
  contractorId: string;
  onCreateInvoice: (invoice: Omit<Invoice, 'id'>) => void;
  onUpdateInvoice: (id: string, invoice: Partial<Invoice>) => void;
}

export default function Invoices({ invoices, jobs, contractorId, onCreateInvoice, onUpdateInvoice }: InvoicesProps) {
  const [showForm, setShowForm] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<Omit<InvoiceItem, 'id'>[]>([
    { description: '', quantity: 1, rate: 0, amount: 0 }
  ]);

  const contractorJobs = jobs.filter(job => 
    job.contractorId === contractorId && job.status === 'completed'
  );

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, rate: 0, amount: 0 }]);
  };

  const updateItem = (index: number, field: keyof Omit<InvoiceItem, 'id'>, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    if (field === 'quantity' || field === 'rate') {
      newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    }
    
    setItems(newItems);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const getTotalAmount = () => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const invoice: Omit<Invoice, 'id'> = {
      jobOrderId: selectedJobId,
      contractorId,
      amount: getTotalAmount(),
      description,
      status: 'draft',
      items: items.map((item, index) => ({
        ...item,
        id: `item-${Date.now()}-${index}`
      }))
    };
    
    onCreateInvoice(invoice);
    setShowForm(false);
    setSelectedJobId('');
    setDescription('');
    setItems([{ description: '', quantity: 1, rate: 0, amount: 0 }]);
  };

  const submitInvoice = (invoiceId: string) => {
    onUpdateInvoice(invoiceId, { 
      status: 'submitted', 
      submittedAt: new Date().toISOString() 
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Invoices</h2>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
          disabled={contractorJobs.length === 0}
        >
          <Plus size={16} />
          <span>Create Invoice</span>
        </button>
      </div>

      {contractorJobs.length === 0 && (
        <div className="card text-center py-8">
          <FileText size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">No completed jobs available for invoicing</p>
        </div>
      )}

      {showForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Create New Invoice</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Job Order</label>
                <select
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="input-field mt-1"
                  required
                >
                  <option value="">Select a job</option>
                  {contractorJobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} - ${job.budget.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="input-field mt-1"
                  placeholder="Invoice description"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-700">Invoice Items</label>
                <button
                  type="button"
                  onClick={addItem}
                  className="btn-secondary text-sm"
                >
                  Add Item
                </button>
              </div>
              
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <input
                        type="text"
                        placeholder="Item description"
                        value={item.description}
                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                        className="input-field"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        placeholder="Qty"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                        className="input-field"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        placeholder="Rate"
                        value={item.rate}
                        onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                        className="input-field"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        value={item.amount.toFixed(2)}
                        className="input-field bg-gray-50"
                        readOnly
                      />
                    </div>
                    <div className="col-span-1">
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="p-2 text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 text-right">
                <span className="text-lg font-semibold">
                  Total: ${getTotalAmount().toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button type="submit" className="btn-primary">
                Create Invoice
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {invoices
          .filter(invoice => invoice.contractorId === contractorId)
          .map((invoice) => {
            const job = jobs.find(j => j.id === invoice.jobOrderId);
            return (
              <div key={invoice.id} className="card">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {job?.title || 'Unknown Job'}
                      </h4>
                      <span className={`px-2 py-1 rounded text-xs ${
                        invoice.status === 'draft' ? 'bg-gray-100 text-gray-800' :
                        invoice.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                        invoice.status === 'approved' ? 'bg-green-100 text-green-800' :
                        invoice.status === 'paid' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {invoice.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-3">{invoice.description}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <DollarSign size={14} />
                        <span>${invoice.amount.toLocaleString()}</span>
                      </div>
                      {invoice.submittedAt && (
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>Submitted: {new Date(invoice.submittedAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {invoice.status === 'draft' && (
                    <button
                      onClick={() => submitInvoice(invoice.id)}
                      className="btn-primary"
                    >
                      Submit Invoice
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}