import axios from 'axios'

export const CreateReportApi = async ({title,description,role})=>{
    try{
     const response = await axios.post(`${import.meta.env.VITE_BACKEND_URl}/report/create-report`,
        {
            title,
            description,
            role
        },{
            withCredentials:true
        }
     )

     return response

    }catch(error){
      console.error(error)
    }
}

export const GetAllReportApi = async ()=>{
    try{
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/report/get-all-reports`,{
            withCredentials:true
        })

        return response

    }catch(error){
        console.error(error)
    }
}

export const GetPendingReportsApi = async()=>{
    try{
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/report/get-pending-reports`,{
            withCredentials:true
        })

        return response

    }catch(error){
        console.error(error)
    }
}

export const GetprogressReportsApi = async()=>{
    try{
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/report/get-progress-reports`,{
            withCredentials:true
        })

        return response

    }catch(error){
        console.error(error)
    }
}

export const GetresolvedReportsApi = async()=>{
    try{
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/report/get-resolved-reports`,{
            withCredentials:true
        })

        return response

    }catch(error){
        console.error(error)
    }
}

export const updateReportsStatusApi = async({id,status})=>{
    try{
        const response = await axios.put(`${import.meta.env.VITE_BACKEND_URl}/report/update-report-status/${id}`,
            {
                status
            },{
            withCredentials:true
        })

        return response

    }catch(error){
        console.error(error)
    }
}