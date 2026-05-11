
import LoginForm from '@/features/auth/components/login/login.form'
import HeaderAuth from '../_components/header'
export default function LoginPage() {
  return (
    <div className='basis-4/5 h-2/4  max-w-113'>
      {/* Heading */}
      <HeaderAuth>Login</HeaderAuth>
      {/* Form */}
      <LoginForm/>
    </div>
  )
}

