'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

interface TradeEnquiryFormProps {
  mode: 'wholesale' | 'export';
  whatsappNumber?: string;
}

export default function TradeEnquiryForm({ mode, whatsappNumber }: TradeEnquiryFormProps) {
  const isExport = mode === 'export';
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [countryOrCity, setCountryOrCity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [bagTypes, setBagTypes] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const rawWa = (whatsappNumber || '+919847000000').replace(/[^0-9]/g, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim()) {
      setError('Name and phone number are required.');
      return;
    }

    setSubmitting(true);
    try {
      const compiledMessage = [
        isExport ? 'Type: International Export Enquiry' : 'Type: Wholesale / Distributor Enquiry',
        company.trim() ? `Company: ${company.trim()}` : null,
        countryOrCity.trim() ? `${isExport ? 'Country' : 'City/State'}: ${countryOrCity.trim()}` : null,
        bagTypes.trim() ? `Bag Categories: ${bagTypes.trim()}` : null,
        quantity.trim() ? `Estimated Quantity: ${quantity.trim()}` : null,
        notes.trim() ? `Notes: ${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join(' | ');

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          article_number: isExport ? 'EXPORT-ENQUIRY' : 'WHOLESALE-ENQUIRY',
          model_name: isExport ? 'International Export Order' : 'Wholesale / Distributor Order',
          customer_name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          message: compiledMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit enquiry.');
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Unable to send enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waText = encodeURIComponent(
      `Hello EFBY, I submitted a ${isExport ? 'export' : 'wholesale'} enquiry (${name}${company ? `, ${company}` : ''}).`
    );
    return (
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 size={26} />
        </div>
        <h3 className="text-xl font-serif font-bold text-[#1C1512]">Enquiry Received</h3>
        <p className="text-sm text-[#5E524B] max-w-md mx-auto">
          Thank you, <strong>{name}</strong>. Our team in Alappuzha, Kerala will contact you shortly.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/${rawWa}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <MessageSquare size={15} />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setEmail('');
              setNotes('');
            }}
            className="px-5 py-2.5 rounded-lg border border-[#1C1512] text-[#1C1512] text-xs font-bold uppercase tracking-wider hover:bg-[#1C1512] hover:text-white transition-colors"
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
      <div className="space-y-1">
        <h3 className="text-xl font-serif font-bold text-[#1C1512]">
          {isExport ? 'International Buyer Enquiry Form' : 'Wholesale & Distributor Enquiry Form'}
        </h3>
        <p className="text-xs text-[#5E524B]">
          No minimum order quantity (MOQ). Fixed price per unit for any quantity.
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center gap-2">
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            Business / Company Name
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Store or company name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={isExport ? '+971 ...' : '+91 ...'}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            {isExport ? 'Destination Country' : 'City / State'}
          </label>
          <input
            type="text"
            value={countryOrCity}
            onChange={(e) => setCountryOrCity(e.target.value)}
            placeholder={isExport ? 'e.g. UAE, Bahrain, Oman' : 'e.g. Kochi, Kerala'}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            Bag Types Needed
          </label>
          <input
            type="text"
            value={bagTypes}
            onChange={(e) => setBagTypes(e.target.value)}
            placeholder="School, Laptop, Office..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
            Quantity (No MOQ)
          </label>
          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Any quantity"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
          Order Details / Message
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share article numbers, bag types, or delivery questions..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm text-[#1C1512] outline-none focus:border-[#1C1512] resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#1C1512] hover:bg-[#D9383A] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Send size={14} />
        <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
      </button>
    </form>
  );
}
