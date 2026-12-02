import React, { useEffect, useRef, useState } from 'react'
import { FaFileDownload } from "react-icons/fa";
import { AiFillBackward } from "react-icons/ai";
import Preview from '../Components/Preview';
import Edit from '../Components/Edit'
import { Link, useParams } from 'react-router-dom';
import { getResumeAPI } from '../services/allAPI';
import html2canvas from 'html2canvas';
import { jsPDF } from "jspdf";

function View() {

  //returns an object of key/value-pairs of the dynamic params from the current URL that were matched by the routes
  const {id}=useParams()

 const previewRef=useRef()
  //console.log(id);

  const[resume,setResume]=useState({})
  
  const viewResume=async()=>{
    const result=await getResumeAPI(id)
    console.log(result);
    if(result.status==200){
      setResume(result.data)
    }
    
  }

  useEffect(()=>{
    viewResume()
  },[])

  const dowmloadCV=async()=>{
    const PreviewTag=previewRef.current
  //console.log(previewRef);
  const canvas=await html2canvas(PreviewTag)
 // console.log(canvas);
  canvas.toBlob(async(imgFile)=>{
    //create a formdata to send a file via API
    const formData=new FormData()
    formData.append("file",imgFile)
    formData.append("upload_preset","rbImage")

    //generate resume image using cloudinary api
    const result=await fetch('https://api.cloudinary.com/v1_1/m7ptsufy/auto/upload',{
      method:'POST',
      body:formData
    })

    const serverData=await result.json()
    console.log(serverData);
    const url=serverData.secure_url
    console.log(url);
    
    
  })
  }

  // const generatePDF=async(resumeImg)=>{
  //   const pdf=new jsPDF()
  //   const imgWidth=pdf.internal.pageSize.getWidth()
  //   const imgHeight=pdf.internal.pageSize.getHeight()
  // }

  return (
    <>
      <div className='container my-5'>
        <div className='row'>
          <div className='col-lg-2'></div>
          <div className='col-lg-8'>
            {/* navigation icons */}
            <div className='d-flex justify-content-center align-items-center'>
              {/* download */}
              <button onClick={dowmloadCV} style={{color:'#714a2f'}} className='btn me-2'><FaFileDownload className='fs-5'/> Download CV</button>

              {/* edit */}
                  <Edit resumeDetails={resume} setResumeDetails={setResume}/>
              {/* back */}

              <Link to={'/form'} style={{color: '#714a2f'}} className='btn'> <AiFillBackward className='fs-5'/>Home</Link>
            </div>

            {/* previous component */}
                  <div ref={previewRef} className='p-5'>
                    <Preview resumeDetails={resume}/>
                  </div>
            
          </div>
          <div className='col-lg-2'></div>

        </div>
      </div>
    </>
  )
}

export default View