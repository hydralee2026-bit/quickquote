"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, FileText, Trash2, Copy } from "lucide-react";

interface Quote {
  id: string;
  trade: string;
  customerName: string;
  total: number;
  isTemplate: boolean;
  templateName: string | null;
  createdAt: string;
}

export default function Dashboard() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [templates, setTemplates] = useState<Quote[]>([]);
  const [activeTab, setActiveTab] = useState<"quotes" | "templates">("quotes");

  useEffect(() => {
    const savedQuotes = localStorage.getItem("quickquote_quotes");
    const savedTemplates = localStorage.getItem("quickquote_templates");
    
    if (savedQuotes) {
      setQuotes(JSON.parse(savedQuotes));
    }
    if (savedTemplates) {
      setTemplates(JSON.parse(savedTemplates));
    }
  }, []);

  const deleteQuote = (id: string) => {
    const updated = quotes.filter(q => q.id !== id);
    setQuotes(updated);
    localStorage.setItem("quickquote_quotes", JSON.stringify(updated));
  };

  const deleteTemplate = (id: string) => {
    const updated = templates.filter(t => t.id !== id);
    setTemplates(updated);
    localStorage.setItem("quickquote_templates", JSON.stringify(updated));
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <Link
          href="/quote/new"
          className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium"
        >
          <Plus className="mr-2 h-5 w-5" />
          New Quote
        </Link>
      </div>

      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab("quotes")}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === "quotes"
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Quotes ({quotes.length})
          </button>
          <button
            onClick={() => setActiveTab("templates")}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === "templates"
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Templates ({templates.length})
          </button>
        </nav>
      </div>

      {activeTab === "quotes" && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {quotes.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No quotes yet</p>
              <Link
                href="/quote/new"
                className="inline-flex items-center text-primary-600 hover:text-primary-700"
              >
                <Plus className="mr-1 h-4 w-4" />
                Create your first quote
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {quotes.map((quote) => (
                <li key={quote.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {quote.customerName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {quote.trade} • {formatDate(quote.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-lg font-semibold text-gray-900">
                        ${quote.total.toFixed(2)}
                      </span>
                      <button
                        onClick={() => deleteQuote(quote.id)}
                        className="p-2 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {activeTab === "templates" && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {templates.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No templates saved</p>
              <p className="text-sm text-gray-400">
                Save a quote as template to reuse it later
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {templates.map((template) => (
                <li key={template.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {template.templateName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {template.trade} • {formatDate(template.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Link
                        href={`/quote/new?template=${template.id}`}
                        className="p-2 text-gray-400 hover:text-primary-600"
                      >
                        <Copy className="h-5 w-5" />
                      </Link>
                      <button
                        onClick={() => deleteTemplate(template.id)}
                        className="p-2 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
