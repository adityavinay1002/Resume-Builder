import React from 'react';

const TextArea = ({ label, value, onChange, placeholder, required = false, name, rows = 4, error }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">
                    {label}
                </label>
            )}
            <textarea
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                rows={rows}
                className={`w-full p-4 bg-gray-50 border ${error ? 'border-red-500' : 'border-gray-100'
                    } rounded-2xl outline-none focus:ring-2 ${error ? 'focus:ring-red-500' : 'focus:ring-blue-500'
                    } transition-all font-medium text-gray-700 placeholder-gray-300 shadow-sm resize-none`}
            />
            {error && <p className="text-red-500 text-[10px] font-bold ml-1 uppercase">{error}</p>}
        </div>
    );
};

export default TextArea;
