'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Download, Calendar, DollarSign, User, MapPin } from 'lucide-react'
import jsPDF from 'jspdf'

export default function PaymentDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const [payment, setPayment] = useState<any>(null)

  const samplePayments = [
    {
      id: 'INV-001',
      jobTitle: 'Broken Boiler Repair',
      property: '8 Pine Close',
      amount: 450,
      status: 'paid',
      dueDate: '2024-12-15',
      paidDate: '2024-12-14',
      invoiceDate: '2024-12-10',
      paymentMethod: 'Bank Transfer',
      clientName: 'John Smith',
      clientEmail: 'john.smith@email.com',
      description: 'Emergency boiler repair including parts replacement and system testing.'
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
      paymentMethod: 'Bank Transfer',
      clientName: 'Sarah Johnson',
      clientEmail: 'sarah.johnson@email.com',
      description: 'Fixed burst pipe under kitchen sink with new fittings.'
    }
  ]

  useEffect(() => {
    const foundPayment = samplePayments.find(p => p.id === params.id)
    setPayment(foundPayment)
  }, [params.id])

  const downloadPDF = () => {
    if (!payment) return
    
    const pdf = new jsPDF()
    
    pdf.setFontSize(20)
    pdf.text(`INVOICE ${payment.id}`, 105, 30, { align: 'center' })
    
    pdf.setFontSize(12)
    pdf.text(`Generated: ${new Date().toLocaleDateString()}`, 105, 40, { align: 'center' })
    
    pdf.setFontSize(14)
    pdf.text('BILL TO:', 20, 60)
    pdf.setFontSize(12)
    pdf.text(payment.clientName, 20, 70)
    pdf.text(payment.clientEmail, 20, 80)
    
    pdf.setFontSize(14)
    pdf.text('JOB DETAILS:', 20, 100)
    pdf.setFontSize(12)
    pdf.text(`Job: ${payment.jobTitle}`, 20, 110)
    pdf.text(`Property: ${payment.property}`, 20, 120)
    pdf.text(`Description: ${payment.description}`, 20, 130)
    
    pdf.setFontSize(14)
    pdf.text('PAYMENT INFORMATION:', 20, 150)
    pdf.setFontSize(12)
    pdf.text(`Status: ${payment.status.toUpperCase()}`, 20, 160)
    pdf.text(`Invoice Date: ${new Date(payment.invoiceDate).toLocaleDateString()}`, 20, 170)
    pdf.text(`Due Date: ${new Date(payment.dueDate).toLocaleDateString()}`, 20, 180)
    if (payment.paidDate) {
      pdf.text(`Paid Date: ${new Date(payment.paidDate).toLocaleDateString()}`, 20, 190)
    }
    pdf.text(`Payment Method: ${payment.paymentMethod}`, 20, 200)
    
    pdf.setFontSize(16)
    pdf.text(`TOTAL: £${payment.amount}`, 150, 220, { align: 'right' })
    
    pdf.text('Thank you for your business!', 105, 260, { align: 'center' })
    
    pdf.save(`invoice-${payment.id}.pdf`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 border-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (!payment) {
    return <div className="p-6">Payment not found</div>
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Payments
      </button>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Invoice {payment.id}</h1>
            <p className="text-gray-600">Generated on {new Date(payment.invoiceDate).toLocaleDateString()}</p>
          </div>
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bill To:</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-400" />
                <span>{payment.clientName}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 text-gray-400">@</span>
                <span>{payment.clientEmail}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Status:</h3>
            <span className={`inline-block px-4 py-2 rounded-lg text-sm font-medium border ${getStatusColor(payment.status)}`}>
              {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
            </span>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Job Details</h3>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-500">Job Title</label>
                <p className="text-lg font-semibold text-gray-900">{payment.jobTitle}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Property</label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-900">{payment.property}</span>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-gray-500">Description</label>
              <p className="text-gray-900 mt-1">{payment.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500">Invoice Date</label>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{new Date(payment.invoiceDate).toLocaleDateString()}</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Due Date</label>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{new Date(payment.dueDate).toLocaleDateString()}</span>
              </div>
            </div>
            {payment.paidDate && (
              <div>
                <label className="text-sm font-medium text-gray-500">Paid Date</label>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4 text-green-500" />
                  <span className="text-green-600">{new Date(payment.paidDate).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-gray-900">Payment Method:</span>
            <span className="text-gray-700">{payment.paymentMethod}</span>
          </div>
          
          <div className="flex justify-between items-center text-2xl font-bold">
            <span className="text-gray-900">Total Amount:</span>
            <div className="flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-green-600" />
              <span className="text-green-600">£{payment.amount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-500">
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  )
}