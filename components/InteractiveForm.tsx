"use client";

import { useState } from 'react';

export default function InteractiveForm() {
// 1. Expanded state with different data types for demonstration
const [formData, setFormData] = useState({
username: '',
email: '',
role: 'frontend', // For the <select> element
termsAccepted: false // For the <input type="checkbox"> element
});

const [eventLog, setEventLog] = useState<string[]>([]);
const [activeField, setActiveField] = useState<string | null>(null);

// Helper function to log events (Keeps only the last 10 entries)
const addLog = (message: string) => {
setEventLog((prev) => [message, ...prev].slice(0, 10));
};

// --- FORM EVENTS (onChange) ---
const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
const { name, value, type } = e.target;

// Key lesson: Checkboxes rely on the 'checked' property, not 'value'
const isCheckbox = type === 'checkbox';
const finalValue = isCheckbox ? (e.target as HTMLInputElement).checked : value;

setFormData((prev) => ({ ...prev, [name]: finalValue }));
addLog(`📝 onChange: Field [${name}] updated to '${finalValue}'`);
};

// --- INTERFACE EVENTS (Focus) ---
const handleFocus = (fieldName: string) => {
setActiveField(fieldName);
addLog(`👁️ onFocus: Entered field [${fieldName}]`);
};
const handleBlur = (fieldName: string) => {
setActiveField(null);
addLog(`🙈 onBlur: Left field [${fieldName}]`);
};

// --- KEYBOARD EVENTS ---
const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
addLog(`⌨️ onKeyDown: Key pressed -> ${e.key}`);
};

// --- CLIPBOARD EVENTS ---
const handleCopy = () => addLog(`📋 onCopy: User copied the email!`);
const handlePaste = () => addLog(`📥 onPaste: User pasted text into the email!`);

// --- MOUSE EVENTS ---
const handleMouseEnter = () => addLog(`🖱️ onMouseEnter: Cursor entered action area`);
const handleMouseLeave = () => addLog(`🖱️ onMouseLeave: Cursor left action area`);

const handleDoubleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
// Prevent accidental form submission
e.preventDefault();
setFormData({ username: '', email: '', role: 'frontend', termsAccepted: false });
addLog(`🧨 onDoubleClick: Form reset to initial state!`);
};

// --- SUBMIT EVENT ---
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
// Critical: Prevent default browser behavior (page reload)
e.preventDefault();

// Frontend validation simulation
if (!formData.termsAccepted) {
addLog("❌ onSubmit Error: You must accept the terms and conditions.");
return;
}

addLog("✅ onSubmit: preventDefault() executed. Data ready to send!");
console.log("Final Payload:", formData);
};

return (
<div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

{/* LEFT PANEL: FORM LAYOUT */}
<div>
<h2 className="text-2xl font-bold mb-6 text-gray-800">Create your Profile</h2>

<form onSubmit={handleSubmit} className="space-y-4">

{/* Text Input + Keyboard Events */}
<div>
<label className="block text-sm font-medium text-gray-700">Username (Test your keyboard)</label>
<input
type="text"
name="username"
value={formData.username}
onChange={handleChange}
onFocus={() => handleFocus('username')}
onBlur={() => handleBlur('username')}
onKeyDown={handleKeyDown}
className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-black focus:ring-blue-500 focus:border-blue-500"
placeholder="Type and watch the console..."
/>
{activeField === 'username' && <p className="text-xs text-blue-600 mt-1 animate-pulse">Helper: Keep typing to see keyboard events.</p>}
</div>

{/* Email Input + Clipboard Events */}
<div>
<label className="block text-sm font-medium text-gray-700">Email (Test copy/paste)</label>
<input
type="email"
name="email"
value={formData.email}
onChange={handleChange}
onFocus={() => handleFocus('email')}
onBlur={() => handleBlur('email')}
onCopy={handleCopy}
onPaste={handlePaste}
className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-black focus:ring-blue-500 focus:border-blue-500"
placeholder="example@mail.com"
/>
{activeField === 'email' && <p className="text-xs text-blue-600 mt-1 animate-pulse">Helper: Try pasting text here.</p>}
</div>

{/* Select Element */}
<div>
<label className="block text-sm font-medium text-gray-700">Specialty Role</label>
<select
name="role"
value={formData.role}
onChange={handleChange}
onFocus={() => handleFocus('role')}
onBlur={() => handleBlur('role')}
className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-black focus:ring-blue-500 focus:border-blue-500"
>
<option value="frontend">Frontend Developer</option>
<option value="backend">Backend Developer</option>
<option value="fullstack">Fullstack Developer</option>
</select>
</div>

{/* Checkbox Element */}
<div className="flex items-center mt-4">
<input
type="checkbox"
name="termsAccepted"
id="terms"
checked={formData.termsAccepted}
onChange={handleChange}
className="h-4 w-4 text-blue-600 border-gray-300 rounded"
/>
<label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
I accept the terms and conditions
</label>
</div>

{/* Button Area + Mouse Events */}
<div
className="pt-4 mt-4 border-t border-gray-200 p-2 bg-gray-50 rounded"
onMouseEnter={handleMouseEnter}
onMouseLeave={handleMouseLeave}
>
<p className="text-xs text-gray-500 mb-2 text-center">Action Area (Hover your mouse here)</p>
<div className="flex space-x-2">
<button type="submit" className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition">
Submit Form
</button>

<button
type="button"
onDoubleClick={handleDoubleClick}
className="flex-1 bg-red-100 text-red-700 py-2 px-4 rounded-md hover:bg-red-200 transition"
>
Double Click to Clear
</button>
</div>
</div>

</form>
</div>

{/* RIGHT PANEL: EVENT CONSOLE LOG */}
<div className="bg-gray-900 text-green-400 p-4 rounded-md font-mono text-sm h-[500px] flex flex-col">
<div className="flex justify-between items-center border-b border-gray-700 pb-2 mb-2">
<h3 className="text-white font-bold">Event Terminal</h3>
<span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">React SyntheticEvents</span>
</div>

<ul className="flex-1 overflow-y-auto space-y-1">
{eventLog.map((log, index) => {
const isError = log.includes('❌');
const isSuccess = log.includes('✅');
const isMouse = log.includes('🖱️') || log.includes('👁️') || log.includes('🙈');

return (
<li
key={index}
className={`py-1 border-b border-gray-800/50 ${
isError ? 'text-red-400' :
isSuccess ? 'text-blue-400 font-bold' :
isMouse ? 'text-yellow-400' : 'opacity-90'
}`}
>
<span className="text-gray-500 mr-2 text-xs">[{new Date().toLocaleTimeString()}]</span>
{log}
</li>
);
})}
{eventLog.length === 0 && <li className="text-gray-500">Waiting for user interaction...</li>}
</ul>

</div>

</div>
);
}
