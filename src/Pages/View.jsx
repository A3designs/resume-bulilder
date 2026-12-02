import React, { useEffect, useState, useRef } from 'react'
import { AiFillBackward } from 'react-icons/ai'
import { FaFileDownload } from 'react-icons/fa'
import Preview from '../Components/Preview'
import { Link, useParams } from 'react-router-dom'
import Edit from '../Components/Edit'
import { downloadResumeAPI, getResumeAPI } from '../services/allAPI'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf';


function View() {
  // Returns an object of key/value-pairs of the dynamic params from 
  // the current URL that were matched by the routes.
  //  Child routes inherit all params from their parent routes.
  const { id } = useParams()
  const previewRef = useRef()
  // console.log(id);

  // store api result in resume variable
  const [resume, setResume] = useState({})

  const viewResume = async () => {
    // fetch api result 
    const result = await getResumeAPI(id)
    // console.log(result);
    if (result.status == 200) {
      setResume(result.data)
    }

  }

  useEffect(() => {
    viewResume()
  }, [])

  // downloading vc
  const downloadCV = async () => {
    const previewTag = previewRef.current
    // console.log(previewTag)
    const canvas = await html2canvas(previewTag)
    // console.log(canvas)
    canvas.toBlob(async (imgFile) => {
      // create a formData to send a file via API
      const formData = new FormData()
      formData.append("file", imgFile)
      formData.append("upload_preset", "resumes")
      // generate resume image using cloudinary api
      const result = await fetch('https://api.cloudinary.com/v1_1/kz4iiwrl/auto/upload', {
        method: 'POST',
        body: formData
      })
      const serverData = await result.json()
      // console.log(serverData);
      const url = serverData.secure_url
      console.log(url);

      generatePDF(url)

    })

  }

  const generatePDF = async (resumeImg) => {
    const pdf = new jsPDF()
    const imgHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = pdf.internal.pageSize.getWidth()
    pdf.addImage(resumeImg, 'PNG', 1, 1, imgHeight, imgWidth)
    // date and time format
    const today = new Date();
    const timeStamp = `${today.toLocaleDateString()},${today.toLocaleTimeString()}`
    console.log(timeStamp);
    
    // apiCall to upload details to jsonserver
    const result = await downloadResumeAPI({ timeStamp, resumeImg, resumeId: resume.id, jobRole: resume.job })
    if (result.status == 201) {
      pdf.save(`${resume.fullName}-cv.pdf`)
    }
  }


  return (
    <>
      <div className='container my-5'>
        <div className='row'>
          <div className="col-lg-2"></div>
          <div className="col-lg-8">
            {/* navigation icons*/}
            <div className='d-flex justify-content-center align-items-center'>
              {/* download */}
              <button onClick={downloadCV} style={{ color: '#714a2f' }} className='btn me-2'><FaFileDownload className='fs-5' />Download CV</button>
              {/* edit */}
              <Edit resumeDetails={resume} setResumeDetails={setResume} />
              {/* back */}
              <Link to={'/form'} style={{ color: '#714a2f' }} className='btn'><AiFillBackward className='fs-3' />Home</Link>
            </div>
            {/* preview component */}
            <div className='p-5' ref={previewRef}>
              <Preview resumeDetails={resume} />
            </div>
          </div>
          <div className="col-lg-2"></div>
        </div>
      </div>
    </>
  )
}

export default View
