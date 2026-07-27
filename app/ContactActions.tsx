"use client";

import { useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const contacts = [
  { key: "email", label: "Email", value: "t2270114252@163.com" },
  { key: "wechat", label: "WeChat", value: "xxhhxxhh316204" },
  { key: "phone", label: "Phone", value: "19122079553" },
];

function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

export function ContactActions() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <div className="contact-actions">
      {contacts.map((contact) => {
        const isOpen = activeKey === contact.key;
        const isCopied = copiedKey === contact.key;
        return (
          <div className={`contact-item ${isOpen ? "is-open" : ""}`} key={contact.key}>
            {isOpen && (
              <div className="contact-reveal">
                <span>{contact.value}</span>
                <button
                  type="button"
                  onClick={() => copyValue(contact.key, contact.value)}
                  aria-label={`复制${contact.label}`}
                  title={`复制 ${contact.value}`}
                >
                  <CopyIcon />
                </button>
              </div>
            )}
            <button
              className="contact-pill"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setActiveKey(isOpen ? null : contact.key)}
            >
              <span>{isCopied ? "Copied" : contact.label}</span>
              <CopyIcon />
            </button>
          </div>
        );
      })}
      <a
        className="contact-pill resume-pill"
        href={`${basePath}/li-yuxian-resume.pdf`}
        target="_blank"
        rel="noreferrer"
      >
        <span>Résumé</span>
        <span aria-hidden="true">↗</span>
      </a>
      <span className="copy-status" aria-live="polite">
        {copiedKey ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
