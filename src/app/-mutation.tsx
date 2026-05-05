import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {auth} from "@/service/authService"


export const useAuthReq = (onSuccess: ) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data:{
      email:string;
      password:string;
    }) => {
      const response = await auth(data)
        return response
    }, onSuccess: (response) => {
      queryClient.invalidateQueries({queryKey: ['token']});
      
    },
    onError: async (err:{
      response: unknown
    }) => {
      return err?.response || "err"
    },
  })
}