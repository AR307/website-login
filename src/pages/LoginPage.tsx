import { Mail } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthShell } from '../components/auth/AuthShell'
import { CheckboxField } from '../components/ui/CheckboxField'
import { InputField } from '../components/ui/InputField'
import { PasswordField } from '../components/ui/PasswordField'
import { StatusBanner } from '../components/ui/StatusBanner'
import { ThirdPartyButton } from '../components/ui/ThirdPartyButton'
import type { AuthPageProps, FormBanner, LoginFormData, LoginFormErrors } from '../types/auth'
import { validateLogin } from '../utils/validation'

const initialState: LoginFormData = {
  email: '',
  password: '',
  remember: true,
}

const initialErrors: LoginFormErrors = {}

const wait = (duration: number) => new Promise((resolve) => setTimeout(resolve, duration))

export function LoginPage({ locale, setLocale, copy }: AuthPageProps) {
  const [formData, setFormData] = useState<LoginFormData>(initialState)
  const [errors, setErrors] = useState<LoginFormErrors>(initialErrors)
  const [banner, setBanner] = useState<FormBanner | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const bannerMessage =
    banner?.key === 'success'
      ? copy.login.successMessage
      : banner?.key === 'forgot'
        ? copy.login.forgotFeedback
      : banner?.key === 'google'
          ? copy.common.googleFeedback
          : null

  const emailError = errors.email ? copy.validation[errors.email] : undefined
  const passwordError = errors.password ? copy.validation[errors.password] : undefined

  const updateField = <K extends keyof LoginFormData>(field: K, value: LoginFormData[K]) => {
    const nextFormData = { ...formData, [field]: value }
    const nextErrors = validateLogin(nextFormData)

    setFormData(nextFormData)
    setErrors((current) => ({
      ...current,
      [field]: current[field] ? nextErrors[field] : undefined,
    }))
    setBanner(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateLogin(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setBanner(null)
      return
    }

    setIsSubmitting(true)
    await wait(850)
    setIsSubmitting(false)
    setBanner({ tone: 'success', key: 'success' })
  }

  return (
    <AuthShell
      locale={locale}
      onLocaleChange={setLocale}
      copy={copy}
      pageBadge={copy.login.badge}
    >
      <section className="auth-card">
        <div className="auth-card__header">
          <span className="auth-card__badge">{copy.login.badge}</span>
          <h1>{copy.login.title}</h1>
          <p>{copy.login.subtitle}</p>
        </div>

        {banner && bannerMessage ? <StatusBanner tone={banner.tone} message={bannerMessage} /> : null}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <InputField
            id="login-email"
            label={copy.login.emailLabel}
            type="email"
            value={formData.email}
            placeholder={copy.login.emailPlaceholder}
            autoComplete="email"
            icon={Mail}
            error={emailError}
            onChange={(event) => updateField('email', event.target.value)}
          />

          <PasswordField
            id="login-password"
            label={copy.login.passwordLabel}
            placeholder={copy.login.passwordPlaceholder}
            value={formData.password}
            error={passwordError}
            showLabel={copy.common.showPassword}
            hideLabel={copy.common.hidePassword}
            onChange={(password) => updateField('password', password)}
          />

          <div className="auth-form__row">
            <CheckboxField
              id="remember-me"
              checked={formData.remember}
              label={copy.login.remember}
              onChange={(remember) => setFormData((current) => ({ ...current, remember }))}
            />

            <button
              type="button"
              className="text-link"
              onClick={() => setBanner({ tone: 'info', key: 'forgot' })}
            >
              {copy.login.forgotPassword}
            </button>
          </div>

          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? copy.common.loading : copy.login.submit}
          </button>
        </form>

        <div className="separator" aria-hidden="true">
          <span>{copy.common.orContinue}</span>
        </div>

        <ThirdPartyButton
          label={copy.common.googleAction}
          onClick={() => setBanner({ tone: 'info', key: 'google' })}
        />

        <p className="auth-card__footer">
          {copy.login.switchPrompt}{' '}
          <Link to="/register" className="text-link text-link--inline">
            {copy.login.switchAction}
          </Link>
        </p>
      </section>
    </AuthShell>
  )
}
