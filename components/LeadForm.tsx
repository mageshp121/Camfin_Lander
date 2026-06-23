'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Loader2 } from 'lucide-react';
import { leadSchema, LeadFormData } from '@/lib/validations';
import { COURSES, BRANCHES } from '@/lib/constants';

interface LeadFormProps {
  source?: string;
  ctaText?: string;
  compact?: boolean;
}

export default function LeadForm({
  source = 'hero',
  ctaText = 'Get Free Career Counseling',
  compact = false,
}: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { source },
  });

  const onSubmit = async (data: LeadFormData) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setServerError('Something went wrong. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm text-gray-800 bg-white placeholder-gray-400 outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
      hasError ? 'border-red-400 ring-1 ring-red-400' : 'border-gray-300 hover:border-gray-400'
    }`;

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center justify-center text-center py-8 px-4 gap-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
          >
            <CheckCircle className="text-green-500 w-16 h-16" strokeWidth={1.5} />
          </motion.div>
          <h3 className="text-xl font-bold text-blue-900">Thank You!</h3>
          <p className="text-gray-600 text-sm max-w-xs">
            Our counselor will contact you shortly. Get ready to take the next step in your career!
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`flex flex-col gap-3 ${compact ? '' : ''}`}
          noValidate
        >
          <input type="hidden" {...register('source')} value={source} />

          {/* Name */}
          <div>
            <label htmlFor={`name-${source}`} className="sr-only">
              Full Name
            </label>
            <input
              id={`name-${source}`}
              type="text"
              placeholder="Full Name *"
              autoComplete="name"
              className={inputClass(!!errors.name)}
              {...register('name')}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor={`phone-${source}`} className="sr-only">
              Phone Number
            </label>
            <input
              id={`phone-${source}`}
              type="tel"
              placeholder="Phone Number (10-digit) *"
              autoComplete="tel"
              inputMode="numeric"
              maxLength={10}
              className={inputClass(!!errors.phone)}
              {...register('phone')}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Course */}
          <div>
            <label htmlFor={`course-${source}`} className="sr-only">
              Select Course
            </label>
            <select
              id={`course-${source}`}
              className={inputClass(!!errors.course)}
              {...register('course')}
              defaultValue=""
            >
              <option value="" disabled>
                Select Course *
              </option>
              {COURSES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {errors.course && (
              <p className="text-red-500 text-xs mt-1">{errors.course.message}</p>
            )}
          </div>

          {/* Branch */}
          <div>
            <label htmlFor={`branch-${source}`} className="sr-only">
              Select Branch
            </label>
            <select
              id={`branch-${source}`}
              className={inputClass(!!errors.branch)}
              {...register('branch')}
              defaultValue=""
            >
              <option value="" disabled>
                Select Branch *
              </option>
              {BRANCHES.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
            {errors.branch && (
              <p className="text-red-500 text-xs mt-1">{errors.branch.message}</p>
            )}
          </div>

          {serverError && (
            <p className="text-red-500 text-xs text-center">{serverError}</p>
          )}

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={submitting}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-amber-300 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95"
            whileHover={{ scale: submitting ? 1 : 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting...
              </>
            ) : (
              ctaText
            )}
          </motion.button>

          <p className="text-center text-xs text-gray-400">
            Free counseling • No spam • No fees
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
