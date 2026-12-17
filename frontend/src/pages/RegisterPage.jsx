import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import {
  ArrowRightIcon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
  UserIcon,
} from '../components/Icons'
import { useAuth } from '../context/AuthContext'
import { isEmailAddress, pickFieldErrors } from '../lib/formErrors'

const initialValues = {
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
}

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateValue(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setFormError('')
  }

  function validate() {
    const nextErrors = {}

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).'
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!isEmailAddress(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (values.password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.'
    } else if (!/[A-Za-z]/.test(values.password) || !/\d/.test(values.password)) {
      nextErrors.password = 'Include at least one letter and one number.'
    }

    if (!values.password_confirmation) {
      nextErrors.password_confirmation = 'Confirm your password.'
    } else if (values.password_confirmation !== values.password) {
      nextErrors.password_confirmation = 'The passwords do not match.'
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
      await register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        password_confirmation: values.password_confirmation,
      })
      navigate('/dashboard', { replace: true })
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

  return (
    <AuthLayout>
      <div className="auth-form auth-form--register">
        <div className="auth-heading">
          <span className="eyebrow">Create your account</span>
          <h2>Make yourself at home</h2>
          <p>Two minutes to set up. One secure place for your account.</p>
        </div>

        {formError ? (
          <div className="form-alert" role="alert">
            <span className="form-alert__mark">!</span>
            <p>{formError}</p>
          </div>
        ) : null}

        <form className="auth-form__fields" onSubmit={handleSubmit} noValidate>
          <FormField
            id="name"
            label="Full name"
            icon={UserIcon}
            value={values.name}
            onChange={(event) => updateValue('name', event.target.value)}
            placeholder="Jamie Rivera"
            autoComplete="name"
            error={errors.name}
            disabled={submitting}
          />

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

          <div className="field-pair">
            <FormField
              id="password"
              label="Password"
              type="password"
              icon={LockIcon}
              value={values.password}
              onChange={(event) => updateValue('password', event.target.value)}
              placeholder="Create a password"
              autoComplete="new-password"
              error={errors.password}
              hint="8+ chars"
              disabled={submitting}
            />

            <FormField
              id="password_confirmation"
              label="Confirm password"
              type="password"
              icon={ShieldCheckIcon}
              value={values.password_confirmation}
              onChange={(event) =>
                updateValue('password_confirmation', event.target.value)
              }
              placeholder="Repeat password"
              autoComplete="new-password"
              error={errors.password_confirmation}
              disabled={submitting}
            />
          </div>

          <p className="field-guidance">
            Use at least 8 characters with one letter and one number.
          </p>

          <button className="button button--primary" type="submit" disabled={submitting}>
            <span>{submitting ? 'Creating account…' : 'Create my account'}</span>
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
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <div className="form-assurance">
          <ShieldCheckIcon size={17} />
          <span>Your password is hashed by Laravel before it is stored.</span>
        </div>
      </div>
    </AuthLayout>
  )
}
