"use client"
import axios from "axios"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"

const VerifyEmail = () => {
    const [token, setToken] = useState("")
    const [userId, setUserId] = useState("")
    const [error, setError] = useState("")
    const [verified, setVerified] = useState(false)
    const [loading, setLoading] = useState(false)

    const verifyUserEmail = useCallback(async () => {
        try {
            setLoading(true)
            const res = await axios.post("/api/users/verifyemail", { 
                token, 
                userId 
            })
            console.log(res)
            if (res.status === 200) {
                setVerified(true)
                setError("")
            }
        } catch (err: unknown) {
            const error = err as { response?: { data?: { error?: string } }; message?: string };
            const errorMessage = error.response?.data?.error || error.message || 'Verification failed';
            setError(errorMessage)
            console.error(err)
        } finally {
            setLoading(false)
        }
    }, [token, userId])

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search)
        const urlToken = urlParams.get("token")
        const urlUserId = urlParams.get("id")
        
        if (urlToken && urlUserId) {
            setToken(urlToken)
            setUserId(urlUserId)
        }
    }, [])

    useEffect(() => {
        if (token.length > 0 && userId.length > 0) {
            verifyUserEmail()
        }
    }, [token, userId, verifyUserEmail])

    return <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-2xl font-bold mb-4">Verify Your Email</h1>
        
        {loading && <p className="text-blue-500">Verifying your email...</p>}
        
        {verified && (
            <div className="text-center">
                <p className="text-green-500 mb-4">Email verified successfully!</p>
                <Link href="/login" className="text-blue-500 underline hover:text-blue-700">
                    Go to Login
                </Link>
            </div>
        )}
        
        {error && (
            <div className="text-center">
                <p className="text-red-500 mb-4">Error: {error}</p>
                <Link href="/signup" className="text-blue-500 underline hover:text-blue-700">
                    Back to Signup
                </Link>
            </div>
        )}
        
        {!token || !userId ? (
            <div className="text-center">
                <p className="text-red-500 mb-4">Invalid verification link. Missing token or user ID.</p>
                <Link href="/signup" className="text-blue-500 underline hover:text-blue-700">
                    Back to Signup
                </Link>
            </div>
        ) : null}
    </div>
}

export default VerifyEmail