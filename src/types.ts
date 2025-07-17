/**
 * Context type for race condition test
 */
export interface FormContext {
  submitMessage: string
  setSubmitMessage: (message: string) => void
}
