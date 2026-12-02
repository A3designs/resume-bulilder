import React, { useEffect, useMemo, useState } from 'react'
import { FaBackward, FaForward, FaSearch, FaTrash } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { deleteResumeAPI, getAllResumeAPI } from '../services/allAPI';

function Allresume() {
  const [allResume,setAllResume]=useState([]);
  const [dummyResume,setDummyResume]=useState([]);
  // search key
  const [searchKey,setSearchKey]=useState("")

  const [currentPage,setCurrentPage]=useState(1)
  const rowPerPages=4
  const lastIndexOfCurrentPage=currentPage * rowPerPages
  // firstindex 0 
  const firstIndexOfCurrentPage=lastIndexOfCurrentPage-rowPerPages;
  // slice start with 0 and end with lastidex-1
  const currentResumes=allResume.slice(firstIndexOfCurrentPage,lastIndexOfCurrentPage);
  const totalPages=Math.ceil(allResume.length/rowPerPages)

  const getAllResumes=async()=>{
    const result=await getAllResumeAPI()
    // console.log(result); 
    if(result.status==200){
      setAllResume(result.data)
      setDummyResume(result.data)
    }
  }

  const reemoveResume=async(id)=>{
    if(confirm("Are you sure.. do you want delete...")){
      const result = await deleteResumeAPI(id)
      if(result.status==200){
        getAllResumes()
      }
    }
  }

  useEffect(()=>{
    getAllResumes()
  },[])


  const searchOutput=useMemo(()=>{
    setAllResume(dummyResume.filter(item=>item.job.toLowerCase().includes(searchKey.toLowerCase())))
  },[searchKey])
  return (
    <>
      <div className='my-5 container d-flex justify-content-center align-items-center flex-column' >
        <h1>All saved Resumes</h1>
        <p style={{textAlign:'justify'}} className='my-5'>All resumes submitted to the platform in one place,
           allowing administrators or recruiters to efficiently view, search, filter, and manage candidate profiles. 
           It provides a quick overview of available candidates and their key details, making the recruitment and
            candidate-selection process more organized and efficient.</p>
          <div className='d-flex justify-content-center align-items-center w-50'>
            <input type="text" onChange={(e)=>{setSearchKey(e.target.value);setCurrentPage(1)}} placeholder='Search candidate by their Job Roles'  className='form-control'/>
            <FaSearch style={{marginLeft:'30px '}}/>
          </div>
          <table className='my-5  table table-hover table-stripped'>
              <thead>
                <tr className='table-dark'>
                  <th>#</th>
                  <th>Resume</th>
                  <th>Job Role</th>
                  <th>...</th>
                </tr>
              </thead>
              <tbody>
                {currentResumes.length>0?currentResumes.map((resume,index)=>(<tr>
                  <td>{index+1}</td>
                  <td><Link to={`/view/${resume.id}`}>{resume.fullName.toUpperCase()}</Link></td>
                  <td>{resume.job.toUpperCase()}</td>
                                                        {/* press button, button passing with id */}
                  <td><button className='btn text-danger' onClick={()=>reemoveResume(resume.id)}><FaTrash/></button></td>
                </tr>)):<p>Nothing to display</p>}
              </tbody>
          </table>
          {/* pagination */}
        <div className='d-flex align-item-center'>
          <button className='btn' onClick={()=>setCurrentPage(currentPage-1)}>
            <FaBackward/>
          </button>
          {currentPage}  of  {totalPages}
          <button className='btn' onClick={()=>setCurrentPage(currentPage+1)}>
            <FaForward/>
          </button>
        </div>
      </div>
    </>
  )
}

export default Allresume
