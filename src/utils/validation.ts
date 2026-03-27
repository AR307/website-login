import type {
  LocaleMessages,
  LoginFormData,
  LoginFormErrors,
  RegisterFormData,
  RegisterFormErrors,
} from '../types/auth'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateLogin = (
  data: LoginFormData,
  validation: LocaleMessages['validation'],
): LoginFormErrors => {
  const errors: LoginFormErrors = {}

  if (!data.email.trim()) {
    errors.email = validation.emailRequired
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = validation.invalidEmail
  }

  if (!data.password) {
    errors.password = validation.passwordRequired
  } else if (data.password.length < 8) {
    errors.password = validation.passwordLength
  }

  return errors
}

export const validateRegister = (
  data: RegisterFormData,
  validation: LocaleMessages['validation'],
): RegisterFormErrors => {
  const errors: RegisterFormErrors = {}

  if (!data.email.trim()) {
    errors.email = validation.emailRequired
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = validation.invalidEmail
  }

  if (!data.username.trim()) {
    errors.username = validation.usernameRequired
  }

  if (!data.password) {
    errors.password = validation.passwordRequired
  } else if (data.password.length < 8) {
    errors.password = validation.passwordLength
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = validation.confirmPasswordRequired
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = validation.passwordMismatch
  }

  if (!data.acceptTerms) {
    errors.acceptTerms = validation.acceptTermsRequired
  }

  return errors
}
