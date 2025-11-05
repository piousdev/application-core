/**
 * Common form state management hook
 * Provides reusable form submission patterns
 * Following Tell, Don't Ask principle - exposes behavior, not state setters
 */

"use client";

import { useCallback, useState } from "react";

export interface FormState {
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
}

export interface UseFormStateReturn {
  /** Current form state */
  formState: FormState;
  /** Mark form as submitting (use at start of submission) */
  startSubmission: () => void;
  /** Mark form as submitted successfully */
  setSuccess: () => void;
  /** Set error message and stop submission */
  setError: (error: string) => void;
  /** Reset form state to initial values */
  resetFormState: () => void;
  /** Check if form is in error state */
  hasError: () => boolean;
  /** Check if form submission was successful */
  isSuccess: () => boolean;
}

const initialState: FormState = {
  isSubmitting: false,
  error: null,
  success: false,
};

/**
 * Hook for managing common form submission state
 * Handles loading, error, and success states
 *
 * @example
 * ```tsx
 * const { formState, startSubmission, setSuccess, setError } = useFormState();
 *
 * const handleSubmit = async (data) => {
 *   startSubmission();
 *   try {
 *     await api.submit(data);
 *     setSuccess();
 *   } catch (error) {
 *     setError(error.message);
 *   }
 * };
 * ```
 */
export function useFormState(): UseFormStateReturn {
  const [formState, setFormState] = useState<FormState>(initialState);

  /**
   * Mark form as submitting
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const startSubmission = useCallback((): void => {
    setFormState({
      isSubmitting: true,
      error: null,
      success: false,
    });
  }, []);

  /**
   * Mark form as submitted successfully
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const setSuccess = useCallback((): void => {
    setFormState({
      isSubmitting: false,
      error: null,
      success: true,
    });
  }, []);

  /**
   * Set error message and stop submission
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const setError = useCallback((error: string): void => {
    setFormState({
      isSubmitting: false,
      error,
      success: false,
    });
  }, []);

  /**
   * Reset form state to initial values
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const resetFormState = useCallback((): void => {
    setFormState(initialState);
  }, []);

  /**
   * Check if form is in error state
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const hasError = useCallback((): boolean => {
    return formState.error !== null;
  }, [formState.error]);

  /**
   * Check if form submission was successful
   * ✅ CORRECT: Wrap with useCallback per React documentation
   */
  const isSuccess = useCallback((): boolean => {
    return formState.success;
  }, [formState.success]);

  return {
    formState,
    startSubmission,
    setSuccess,
    setError,
    resetFormState,
    hasError,
    isSuccess,
  };
}
