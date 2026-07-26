import React, { useState } from "react";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import { ShieldCheck } from "lucide-react";

export default function OtpVerificationModal({ isOpen, onClose, onVerify }) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleChange = (value, index) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onVerify();
    }, 1000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Security Verification" maxWidth="max-w-md">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 dark:text-slate-100">Enter OTP Code</h4>
          <p className="text-xs text-slate-500 mt-1">
            We sent a 4-digit verification code to your registered mobile number.
          </p>
        </div>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 my-6">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              id={`otp-input-${idx}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, idx)}
              className="w-12 h-12 text-center text-lg font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          ))}
        </div>

        <Button
          onClick={handleVerify}
          isLoading={loading}
          className="w-full"
          disabled={otp.some((d) => !d)}
        >
          Verify & Continue
        </Button>
      </div>
    </Modal>
  );
}