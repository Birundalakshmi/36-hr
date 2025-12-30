'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { DollarSign, TrendingUp, Calendar, Download, Eye, Clock, CheckCircle, AlertCircle, X } from 'lucide-react'
import jsPDF from 'jspdf'

export default function PaymentsPage() {
  const router = useRouter()
  const [timeFilter, setTimeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const downloadPDF = (payment: any) => {
    const pdf = new jsPDF()
    
    pdf.setFontSize(20)
    pdf.text(`INVOICE ${payment.id}`, 105, 30, { align: 'center' })
    
    pdf.setFontSize(12)
    pdf.text(`Generated: ${new Date().toLocaleDateString()}`, 105, 40, { align: 'center' })
    
    pdf.setFontSize(14)
    pdf.text('BILL TO:', 20, 60)
    pdf.setFontSize(12)
    pdf.text(payment.clientName || 'Client Name', 20, 70)
    
    pdf.setFontSize(14)
    pdf.text('JOB DETAILS:', 20, 90)
    pdf.setFontSize(12)
    pdf.text(`Job: ${payment.jobTitle}`, 20, 100)
    pdf.text(`Property: ${payment.property}`, 20, 110)
    
    pdf.setFontSize(14)
    pdf.text('PAYMENT INFORMATION:', 20, 130)
    pdf.setFontSize(12)
    pdf.text(`Status: ${payment.status.toUpperCase()}`, 20, 140)
    pdf.text(`Due Date: ${new Date(payment.dueDate).toLocaleDateString()}`, 20, 150)
    if (payment.paidDate) {
      pdf.text(`Paid Date: ${new Date(payment.paidDate).toLocaleDateString()}`, 20, 160)
    }
    pdf.text(`Payment Method: ${payment.paymentMethod}`, 20, 170)
    
    pdf.setFontSize(16)
    pdf.text(`TOTAL: £${payment.amount}`, 150, 200, { align: 'right' })
    
    pdf.text('Thank you for your business!', 105, 250, { align: 'center' })
    
    pdf.save(`invoice-${payment.id}.pdf`)
  }

  const viewDetails = (payment: any) => {
    setSelectedPayment(payment)
    setShowDetails(true)
  }

  const payments = [
    {
      id: 'INV-001',
      jobTitle: 'Broken Boiler Repair',
      property: '8 Pine Close',
      amount: 450,
      status: 'paid',
      dueDate: '2024-12-15',
      paidDate: '2024-12-14',
      invoiceDate: '2024-12-10',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 'INV-002',
      jobTitle: 'Kitchen Pipe Leak',
      property: '42 Oak Street',
      amount: 350,
      status: 'pending',
      dueDate: '2024-12-25',
      paidDate: null,
      invoiceDate: '2024-12-20',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 'INV-003',
      jobTitle: 'Bathroom Tile Replacement',
      property: '22 Birch Road',
      amount: 250,
      status: 'overdue',
      dueDate: '2024-12-18',
      paidDate: null,
      invoiceDate: '2024-12-13',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 'INV-004',
      jobTitle: 'Electrical Socket Installation',
      property: '15 Cedar Avenue',
      amount: 180,
      status: 'draft',
      dueDate: '2024-12-30',
      paidDate: null,
      invoiceDate: '2024-12-22',
      paymentMethod: 'Bank Transfer'
    }
  ]

  const filteredPayments = payments.filter(payment => {
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
    const matchesTime = timeFilter === 'all' || 
      (timeFilter === 'this-month' && new Date(payment.invoiceDate).getMonth() === new Date().getMonth())
    return matchesStatus && matchesTime
  })

  const totalEarnings = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
  const overdueAmount = payments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0)
  const thisMonthEarnings = payments.filter(p => 
    p.status === 'paid' && new Date(p.paidDate || '').getMonth() === new Date().getMonth()
  ).reduce((sum, p) => sum + p.amount, 0)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />
      case 'overdue': return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'draft': return <Eye className="w-4 h-4 text-gray-500" />
      default: return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 border-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200'
      case 'draft': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Payments & Earnings</h1>
              <p className="text-gray-600 mt-1">Track your income and manage invoices</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Create Invoice
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">£{totalEarnings.toLocaleString()}</div>
                <div className="text-green-100 text-sm">Total Earnings</div>
              </div>
              <DollarSign className="w-8 h-8 text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">£{thisMonthEarnings.toLocaleString()}</div>
                <div className="text-blue-100 text-sm">This Month</div>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">£{pendingAmount.toLocaleString()}</div>
                <div className="text-yellow-100 text-sm">Pending</div>
              </div>
              <Clock className="w-8 h-8 text-yellow-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">£{overdueAmount.toLocaleString()}</div>
                <div className="text-red-100 text-sm">Overdue</div>
              </div>
              <AlertCircle className="w-8 h-8 text-red-200" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
                <option value="draft">Draft</option>
              </select>

              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Time</option>
                <option value="this-month">This Month</option>
                <option value="last-month">Last Month</option>
                <option value="this-year">This Year</option>
              </select>
            </div>

            <div className="text-sm text-gray-600">
              Showing {filteredPayments.length} of {payments.length} invoices
            </div>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Payment History</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Invoice
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Job Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{payment.id}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(payment.invoiceDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{payment.jobTitle}</div>
                      <div className="text-sm text-gray-500">{payment.property}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900">£{payment.amount.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">{payment.paymentMethod}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(payment.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(payment.status)}`}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">
                          {new Date(payment.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                      {payment.paidDate && (
                        <div className="text-xs text-green-600">
                          Paid: {new Date(payment.paidDate).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => router.push(`/dashboard/payments/${payment.id}`)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => downloadPDF(payment)}
                          className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50"
                          title="Download PDF"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">💳</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No payments found</h3>
            <p className="text-gray-600">No payments match your current filters</p>
          </div>
        )}
      </div>
    </div>
  )
}