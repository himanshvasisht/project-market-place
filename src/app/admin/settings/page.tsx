'use client';
import { useState } from 'react';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[#E8E6E1] rounded-lg p-7 mb-6">
      <h2 className="text-[15px] font-semibold mb-5 pb-4 border-b border-[#E8E6E1]">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, type = 'text', defaultValue = '' }: { label: string; type?: string; defaultValue?: string }) {
  return (
    <div className="flex flex-col gap-1.5 mb-4">
      <label className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B6B]">{label}</label>
      <input type={type} defaultValue={defaultValue} className="h-12 border border-[#E8E6E1] px-4 text-[15px] focus:border-[#0A0A0A] outline-none transition-colors max-w-lg" />
    </div>
  );
}

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [lastLogin] = useState(() => new Date().toLocaleString('en-IN'));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <>
      <div className="sticky top-0 z-30 bg-white border-b border-[#E8E6E1] px-8 h-16 flex items-center justify-between">
        <h1 className="text-[18px] font-semibold">Settings</h1>
        {saved && <p className="text-[13px] text-[#1D9E75] font-medium">✓ Changes saved successfully</p>}
      </div>

      <div className="p-8">
        <Section title="Store Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            <Field label="Store Name" defaultValue="ARKE" />
            <Field label="Contact Email" type="email" defaultValue="hello@arke.in" />
            <Field label="Phone Number" type="tel" defaultValue="+91 98765 00000" />
            <Field label="Store Address" defaultValue="42 Fashion Street, Bengaluru" />
          </div>
          <button onClick={handleSave} className="bg-[#0A0A0A] text-white px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors mt-2">
            Save Changes
          </button>
        </Section>

        <Section title="Change Password">
          <div className="max-w-md space-y-4">
            {['Current Password', 'New Password', 'Confirm New Password'].map((l) => (
              <Field key={l} label={l} type="password" />
            ))}
            <button onClick={handleSave} className="bg-[#0A0A0A] text-white px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2C2C2C] transition-colors">
              Update Password
            </button>
          </div>
        </Section>

        <Section title="Session Information">
          <div className="space-y-3 text-[14px]">
            {[
              { label: 'Last Login', value: lastLogin },
              { label: 'Device', value: 'Chrome on Windows' },
              { label: 'IP Address', value: '192.168.1.1' },
              { label: 'Account Created', value: 'April 1, 2026' },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-4">
                <span className="text-[#B0ADA6] w-36 flex-shrink-0">{label}</span>
                <span className="font-medium text-[#0A0A0A]">{value}</span>
              </div>
            ))}
          </div>
          <button className="mt-6 border border-[#C04848] text-[#C04848] px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.04em] hover:bg-[#FCEBEB] transition-colors">
            Log Out All Sessions
          </button>
        </Section>
      </div>
    </>
  );
}
