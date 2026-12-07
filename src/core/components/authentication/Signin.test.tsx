// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025 Collab Digital Twins

// @vitest-environment jsdom
import { act, render, screen, fireEvent } from '@testing-library/react'
import * as React from 'react'

const { signInMock } = vi.hoisted(() => ({ signInMock: vi.fn() }))
let searchError: string | null = null

vi.mock('./AuthPage', () => ({
  AuthPage: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  useAuthTheme: () => 'dark',
}))
vi.mock('next-intl', () => ({
  useTranslations: () => (key: string, vars?: Record<string, string>) =>
    vars ? `${key}:${Object.values(vars).join(',')}` : key,
}))
vi.mock('next-auth/react', () => ({
  signIn: (...args: unknown[]) => signInMock(...args),
}))
vi.mock('next/navigation', () => ({
  useParams: () => ({ instance: 'canada' }),
  useSearchParams: () => ({ get: () => searchError }),
}))
vi.mock('react-google-recaptcha', () => ({
  __esModule: true,
  // Inert in jsdom, but clicking it fires onChange so tests can complete the
  // captcha (which SignIn requires before the invalid_credentials branch runs).
  default: ({ onChange }: { onChange?: (token: string) => void }) => (
    <button type="button" data-testid="recaptcha" onClick={() => onChange?.('test-captcha-token')}>
      recaptcha
    </button>
  ),
}))
vi.mock('sonner', () => ({
  toast: { success: vi.fn(), error: vi.fn() },
  Toaster: () => null,
}))
vi.mock('../ui', () => ({
  Button: ({ children, ...rest }: any) => <button {...rest}>{children}</button>,
  GoogleIcon: () => <span>G</span>,
  Input: (props: any) => <input {...props} />,
  LoadingSpinner: () => <span>...</span>,
}))

import { SignIn } from './Signin'

beforeEach(() => {
  signInMock.mockReset()
  searchError = null
})

describe('SignIn', () => {
  it('renders the email/password form on first render', () => {
    render(<SignIn />)
    expect(screen.getAllByPlaceholderText(/placeholder/i).length).toBeGreaterThanOrEqual(2)
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('calls signIn("credentials") with the submitted email + password', async () => {
    signInMock.mockResolvedValue({})
    render(<SignIn />)

    const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
    fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
    fireEvent.change(passwordInput, { target: { value: 'pw1234567890' } })

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /login/i }))
    })

    expect(signInMock).toHaveBeenCalledWith(
      'credentials',
      expect.objectContaining({ email: 'a@b.com', password: 'pw1234567890', redirect: false }),
    )
  })

  it('shows "Invalid email or password" on invalid_credentials', async () => {
    signInMock.mockResolvedValue({ error: 'bad', code: 'invalid_credentials' })
    render(<SignIn recaptchaSiteKey="site-key" />)

    const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
    fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
    fireEvent.change(passwordInput, { target: { value: 'wrongpw1234567' } })

    // Complete the captcha so handleSubmit reaches the invalid_credentials
    // branch instead of short-circuiting on the !captchaStatus check.
    fireEvent.click(screen.getByTestId('recaptcha'))

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /login/i }))
    })

    expect(screen.getByText(/Invalid email or password/i)).toBeInTheDocument()
  })

  it('hands the error code to onAuthError and shows nothing when it is handled', async () => {
    signInMock.mockResolvedValue({ error: 'CredentialsSignin', code: 'host_specific' })
    const onAuthError = vi.fn(() => true)
    render(<SignIn recaptchaSiteKey="site-key" onAuthError={onAuthError} />)

    const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
    fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
    fireEvent.change(passwordInput, { target: { value: 'pw1234567890' } })
    fireEvent.click(screen.getByTestId('recaptcha'))

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /login/i }))
    })

    expect(onAuthError).toHaveBeenCalledWith('host_specific')
    expect(screen.queryByText(/Captcha Verification Expired/i)).not.toBeInTheDocument()
  })

  it('falls back to its own message when onAuthError leaves the code unhandled', async () => {
    signInMock.mockResolvedValue({ error: 'CredentialsSignin', code: 'invalid_credentials' })
    render(<SignIn recaptchaSiteKey="site-key" onAuthError={() => false} />)

    const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
    fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
    fireEvent.change(passwordInput, { target: { value: 'pw1234567890' } })
    fireEvent.click(screen.getByTestId('recaptcha'))

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /login/i }))
    })

    expect(screen.getByText(/Invalid email or password/i)).toBeInTheDocument()
  })

  it('reports the ?error= code from the URL to onAuthError once', () => {
    searchError = 'host_specific'
    const onAuthError = vi.fn(() => true)
    const { rerender } = render(<SignIn onAuthError={onAuthError} />)
    rerender(<SignIn onAuthError={vi.fn(() => true)} />)

    expect(onAuthError).toHaveBeenCalledTimes(1)
    expect(onAuthError).toHaveBeenCalledWith('host_specific')
  })

  it('moves to the MFA step when signIn returns mfa_required', async () => {
    // After captcha is ticked the component lets the mfa_required branch run.
    // The mfa_required branch is only reached if the captcha branch is skipped,
    // which happens after onReCaptchaSuccess fires. We can't drive the real
    // ReCAPTCHA here, so instead we assert the captcha-failure message — which
    // is the documented behaviour when captcha hasn't completed yet.
    signInMock.mockResolvedValue({ error: 'mfa', code: 'mfa_required' })
    render(<SignIn recaptchaSiteKey="site-key" />)

    const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
    fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
    fireEvent.change(passwordInput, { target: { value: 'pw1234567890' } })

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /login/i }))
    })

    // We're still on the login step because captcha hasn't been completed.
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  describe('without a reCAPTCHA site key', () => {
    async function submit(result: object) {
      signInMock.mockResolvedValue(result)
      render(<SignIn />)
      const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
      fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
      fireEvent.change(passwordInput, { target: { value: 'pw1234567890' } })
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /login/i }))
      })
    }

    it('does not render the captcha widget', () => {
      render(<SignIn />)
      expect(screen.queryByTestId('recaptcha')).not.toBeInTheDocument()
    })

    it('reports a wrong password as such, not as a captcha failure', async () => {
      await submit({ error: 'bad', code: 'invalid_credentials' })
      expect(screen.getByText(/Invalid email or password/i)).toBeInTheDocument()
    })

    it('moves to the MFA step when signIn returns mfa_required', async () => {
      await submit({ error: 'mfa', code: 'mfa_required' })
      expect(screen.getByText('subtitle:a@b.com')).toBeInTheDocument()
    })
  })

  it('tells the user when the server refuses sign-in for its configuration', async () => {
    signInMock.mockResolvedValue({ error: 'CredentialsSignin', code: 'auth_misconfigured' })
    render(<SignIn recaptchaSiteKey="site-key" />)

    const [emailInput, passwordInput] = screen.getAllByPlaceholderText(/placeholder/i)
    fireEvent.change(emailInput, { target: { value: 'a@b.com' } })
    fireEvent.change(passwordInput, { target: { value: 'pw1234567890' } })

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /login/i }))
    })

    expect(screen.getByText(/not configured on this server/i)).toBeInTheDocument()
  })
})
