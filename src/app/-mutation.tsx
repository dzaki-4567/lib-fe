import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {auth} from "@/service/authService"


export const useAuthReq = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data:{
      email:string;
      password:string;
    }) => await auth (data), 
    onSuccess: (response) => {
      queryClient.invalidateQueries(response)
      
    },
    onError: (err:{
      response?:{
        data?:{
          message?: string
        }
      }
    }) => {
      return err?.response
    }
  })
}