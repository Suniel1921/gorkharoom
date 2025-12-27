import React, { useRef, useEffect } from 'react';

interface OTPInputProps {
    length?: number;
    value: string;
    onChange: (otp: string) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ length = 6, value, onChange }) => {
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    // Create an array of length 'length' filled with characters from 'value' or empty strings
    const otpArray = value.split('').concat(new Array(length - value.length).fill(''));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const val = e.target.value;
        // If it's not a digit and not empty, don't update
        if (val && !/^\d+$/.test(val)) return;

        const newOtpArray = [...otpArray];
        // Only take the last character if multiple are entered
        newOtpArray[index] = val.slice(-1);
        const newOtp = newOtpArray.join('').slice(0, length);
        onChange(newOtp);

        // Auto-focus next input
        if (val && index < length - 1) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        // Handle backspace to focus previous input
        if (e.key === 'Backspace' && !otpArray[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').slice(0, length);
        // Only allow digits
        if (!/^\d+$/.test(pasteData)) return;
        onChange(pasteData);

        // Focus the last input or the one after the pasted data
        const nextIndex = Math.min(pasteData.length, length - 1);
        inputs.current[nextIndex]?.focus();
    };

    return (
        <div className="flex justify-between gap-2 my-4" onPaste={handlePaste}>
            {otpArray.map((digit, index) => (
                <input
                    key={index}
                    ref={(el) => (inputs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    pattern="\d*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`w-12 h-14 border-2 rounded-xl text-center text-2xl font-bold transition-all outline-none ${digit ? 'border-primary text-primary shadow-sm shadow-primary/20' : 'border-gray-200 text-gray-900 focus:border-primary/50'
                        }`}
                />
            ))}
        </div>
    );
};

export default OTPInput;
