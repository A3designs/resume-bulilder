import apiService from "../api/apiService";


// saveResumeAPI - Called by userInputs component when the finish button clicked 
export const saveResumeAPI=async(resumeDetails)=>{
    return await apiService('POST','/resumes',resumeDetails)
}


// getResumeAPI - called by view component when the view component loaded
export const getResumeAPI=async(resumeID)=>{
    return await apiService('GET',`/resumes/${resumeID}`,{})
}


// getAllResumeAPI - called by allResumes component when the component loaded
export const getAllResumeAPI=async()=>{
    return await apiService('GET','/resumes',{})
}

// deleteResumeAPI - called by Resumes component when the button clicked

export const deleteResumeAPI=async(resumeID)=>{
    return await apiService('DELETE',`/resumes/${resumeID}`,{})
}


// editResumeAPI-called by edit component when the update button clicked
export const editResumeAPI=async(resumeID,resumeDetails)=>{
    return await apiService('PUT',`/resumes/${resumeID}`,resumeDetails)
}


// downloadResumeAPI - called by viewComponent when download button clicked
export const downloadResumeAPI=async(resumeDetails)=>{
    return await apiService('POST',`/downloads`,resumeDetails)
}


// getAllDownloadsResumeAPI - called by downloads component when component loaded
export const getAllDownloadsResumeAPI=async()=>{
    return await apiService('GET',`/downloads`,{})
}