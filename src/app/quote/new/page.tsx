"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Plus, Trash2, Save, Download, Wrench, Zap, Droplets, Wind } from "lucide-react";

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  type: "labor" | "material";
}

const trades = [
  { name: "Handyman", icon: Wrench },
  { name: "Electrician", icon: Zap },
  { name: "Plumber", icon: Droplets },
  { name: "HVAC", icon: Wind },
];

function QuoteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template");

  const [trade, setTrade] = useState("Handyman");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: "1", description: "", quantity: 1, unitPrice: 0, type: "labor" },
  ]);
  const [taxRate, setTaxRate] = useState(8.875);
  const [saveAsTemplate, setSaveAsTemplate] = useState(false);
  const [templateName, setTemplateName] = useState("");

  useEffect(() => {
    if (templateId) {
      const templates = JSON.parse(localStorage.getItem("quickquote_templates") || "[]");
      const template = templates.find((t: any) => t.id === templateId);
      if (template) {
        setTrade(template.trade);
        setCustomerName("");
        setCustomerEmail("");
        setCustomerPhone("");
        setJobDescription(template.jobDescription);
        setLineItems(template.lineItems);
        setTaxRate(template.taxRate);
      }
    }
  }, [templateId]);

  const addLineItem = () => {
    setLineItems([
      ...lineItems,
      { id: Date.now().toString(), description: "", quantity: 1, unitPrice: 0, type: "labor" },
    ]);
  };

  const removeLineItem = (id: string) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  const saveQuote = (asTemplate: boolean = false) => {
    const quote = {
      id: Date.now().toString(),
      trade,
      customerName,
      customerEmail,
      customerPhone,
      jobDescription,
      lineItems,
      subtotal,
      taxRate,
      taxAmount,
      total,
      isTemplate: asTemplate,
      templateName: asTemplate ? templateName : null,
      createdAt: new Date().toISOString(),
    };

    if (asTemplate) {
      const templates = JSON.parse(localStorage.getItem("quickquote_templates") || "[]");
      localStorage.setItem("quickquote_templates", JSON.stringify([quote, ...templates]));
    } else {
      const quotes = JSON.parse(localStorage.getItem("quickquote_quotes") || "[]");
      localStorage.setItem("quickquote_quotes", JSON.stringify([quote, ...quotes]));
    }

    router.push("/dashboard");
  };

  const generatePDF = () => {
    // Simple text-based quote for MVP
    const quoteText = `
QUOTE

Trade: ${trade}
Date: ${new Date().toLocaleDateString()}

CUSTOMER
${customerName}
${customerEmail}
${customerPhone}

JOB DESCRIPTION
${jobDescription}

LINE ITEMS
${lineItems.map(item => `${item.description} - Qty: ${item.quantity} x $${item.unitPrice.toFixed(2)} = $${(item.quantity * item.unitPrice).toFixed(2)}`).join('\n')}

Subtotal: $${subtotal.toFixed(2)}
Tax (${taxRate}%): $${taxAmount.toFixed(2)}
TOTAL: $${total.toFixed(2)}
    `.trim();

    const blob = new Blob([quoteText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quote-${customerName.replace(/\s+/g, '-')}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Quote</h1>

      {/* Trade Selector */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select Your Trade
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trades.map((t) => (
            <button
              key={t.name}
              onClick={() => setTrade(t.name)}
              className={`p-4 rounded-lg border-2 flex flex-col items-center transition-colors ${
                trade === t.name
                  ? "border-primary-600 bg-primary-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <t.icon className={`h-8 w-8 mb-2 ${trade === t.name ? "text-primary-600" : "text-gray-400"}`} />
              <span className={`text-sm font-medium ${trade === t.name ? "text-primary-600" : "text-gray-600"}`}>
                {t.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer Name *
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Job Description */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h2>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          placeholder="Describe the work to be performed..."
        />
      </div>

      {/* Line Items */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
          <button
            onClick={addLineItem}
            className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            <Plus className="mr-1 h-4 w-4" />
            Add Item
          </button>
        </div>

        <div className="space-y-4">
          {lineItems.map((item, index) => (
            <div key={item.id} className="flex flex-wrap md:flex-nowrap gap-3 items-end p-3 bg-gray-50 rounded-lg">
              <div className="flex gap-2">
                <button
                  onClick={() => updateLineItem(item.id, "type", "labor")}
                  className={`px-3 py-1.5 text-xs font-medium rounded ${
                    item.type === "labor"
                      ? "bg-primary-100 text-primary-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  Labor
                </button>
                <button
                  onClick={() => updateLineItem(item.id, "type", "material")}
                  className={`px-3 py-1.5 text-xs font-medium rounded ${
                    item.type === "material"
                      ? "bg-primary-100 text-primary-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  Material
                </button>
              </div>
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                  placeholder="Description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div className="w-20">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateLineItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                  placeholder="Qty"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  min="0"
                />
              </div>
              <div className="w-28">
                <input
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => updateLineItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                  placeholder="Price"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="w-24 text-right font-medium text-sm">
                ${(item.quantity * item.unitPrice).toFixed(2)}
              </div>
              <button
                onClick={() => removeLineItem(item.id)}
                className="p-2 text-gray-400 hover:text-red-500"
                disabled={lineItems.length === 1}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tax Rate */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Tax Settings</h2>
        <div className="max-w-xs">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tax Rate (%)
          </label>
          <input
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            step="0.01"
            min="0"
          />
        </div>
      </div>

      {/* Totals */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-end">
          <div className="w-full max-w-xs space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax ({taxRate}%):</span>
              <span>${taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Save as Template */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={saveAsTemplate}
            onChange={(e) => setSaveAsTemplate(e.target.checked)}
            className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <span className="ml-2 text-sm text-gray-700">Save as template for future use</span>
        </label>
        {saveAsTemplate && (
          <div className="mt-3 max-w-md">
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Template name (e.g., 'Standard Electrical Work')"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 justify-end">
        <button
          onClick={generatePDF}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
        >
          <Download className="mr-2 h-5 w-5" />
          Export Quote
        </button>
        {saveAsTemplate ? (
          <button
            onClick={() => saveQuote(true)}
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium"
          >
            <Save className="mr-2 h-5 w-5" />
            Save Template
          </button>
        ) : (
          <button
            onClick={() => saveQuote(false)}
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium"
          >
            <Save className="mr-2 h-5 w-5" />
            Save Quote
          </button>
        )}
      </div>
    </div>
  );
}

export default function NewQuotePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <QuoteForm />
    </Suspense>
  );
}
