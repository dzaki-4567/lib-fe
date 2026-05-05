'use client';


import Image from "next/image";
import styles from "./page.module.css";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { useAuthReq } from "./-mutation";

type MutationError ={
  response?: {
    data?:{
      message?: string
    }
  }
}

export default function Home() {

  const successLogin = (data:{
    
  }) => {

  
    // localStorage.setItem("token_login", data?.token)
  }

  const [showPassword, setShowPassword] = useState(false)
  const {mutate, isPending, error, isError} = useAuthReq()

  const [loginState, setLoginState] = useState({
    email: "",
    password: ""
  })

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e?. preventDefault();
    mutate(loginState)
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

         {
          isError &&
          (error as MutationError)?.response?.data?.message &&
          <span className="text-red-300 my-3">{(error as MutationError)?.response?.data?.message}</span>
        }

        <form onSubmit={onSubmit}>
        <div className={styles.intro}>
          <input
            type="text"
            className="w-100 border-b-2"
            placeholder="email" />
          <div className="relative">
            {
              showPassword ?
                <EyeClosed
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0" /> :
                <Eye
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0" />
            }
            <input
              type={showPassword ? "text" : "password"}
              className="w-100 border-b-2"
              placeholder="password" />
          </div>
          <button 
          disabled={isPending}
          className="w-full bg-blue-400 text-white rounded">Submit
          </button>
        </div>
        </form>
      </main>
    </div>
  );
}
