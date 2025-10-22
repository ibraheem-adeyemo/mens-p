import { redirect } from 'next/navigation'

export default async function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <p className="text-gray-500 mt-2">You are successfully authenticated.</p>
    </div>
  )
}
