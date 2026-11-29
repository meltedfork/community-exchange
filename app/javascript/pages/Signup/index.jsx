import { Head } from '@inertiajs/react'
import SiteLayout from '~/layouts/SiteLayout'
import SignupSection from '~/sections/SignupSection'

// Standalone page for sharing a direct link (/signup). The navbar points to the
// same section on the homepage instead.
export default function Signup() {
  return (
    <>
      <Head title="Sign Up | The Community Exchange" />
      <SignupSection headingLevel={1} lazy={false} />
    </>
  )
}

Signup.layout = (page) => <SiteLayout>{page}</SiteLayout>
