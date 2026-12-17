import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import { ArrowRightIcon, LockIcon, MailIcon, SparkIcon } from '../components/Icons'
import { useAuth } from '../context/AuthContext'
import { isEmailAddress, pickFieldErrors } from '../lib/formErrors'

const initialValues = {
  email: '',
  password: '',
}

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const destination = location.state?.from || '/dashboard'

  function updateValue(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setFormError('')
  }

  function validate() {
    const nextErrors = {}

    if (!values.email.trim()) {
      nextErrors.email = 'Enter the email address for your account.'
    } else if (!isEmailAddress(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!values.password) {
      nextErrors.password = 'Enter your password.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    if (!validate()) return

    setSubmitting(true)

    try {
      await login({
        email: values.email.trim(),
        password: values.password,
      })
      navigate(destination, { replace: true })
    } catch (error) {
      const fieldErrors = pickFieldErrors(error)

      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors)
      } else {
        setFormError(error.message)
      }
    } finally {
      setSubmitting(false)
    }
  }

  function fillDemoAccount() {
    setValues({
      email: 'demo@northgate.test',
      password: 'Demo1234!',
    })
    setErrors({})
    setFormError('')
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-heading">
          <span className="eyebrow">Welcome back</span>
          <h2>Sign in to your account</h2>
          <p>Enter your details to continue to your protected dashboard.</p>
        </div>

        {formError ? (
          <div className="form-alert" role="alert">
            <span className="form-alert__mark">!</span>
            <p>{formError}</p>
          </div>
        ) : null}

        <form className="auth-form__fields" onSubmit={handleSubmit} noValidate>
          <FormField
            id="email"
            label="Email address"
            type="email"
            icon={MailIcon}
            value={values.email}
            onChange={(event) => updateValue('email', event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            error={errors.email}
            disabled={submitting}
          />

          <FormField
            id="password"
            label="Password"
            type="password"
            icon={LockIcon}
            value={values.password}
            onChange={(event) => updateValue('password', event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password}
            disabled={submitting}
          />

          <button className="button button--primary" type="submit" disabled={submitting}>
            <span>{submitting ? 'Signing in…' : 'Sign in'}</span>
            <span className="button__icon">
              {submitting ? (
                <span className="button__spinner" aria-hidden="true" />
              ) : (
                <ArrowRightIcon />
              )}
            </span>
          </button>
        </form>

        <p className="auth-switch">
          New to Northgate? <Link to="/register">Create an account</Link>
        </p>

        <div className="demo-card">
          <span className="demo-card__icon">
            <SparkIcon size={17} />
          </span>
          <div className="demo-card__copy">
            <strong>Presentation shortcut</strong>
            <span>Fill in the seeded demo account.</span>
          </div>
          <button type="button" className="demo-card__button" onClick={fillDemoAccount}>
            Use demo
          </button>
        </div>
      </div>
    </AuthLayout>
  )
}
