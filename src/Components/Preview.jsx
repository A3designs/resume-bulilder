import React from 'react'
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';

function Preview({resumeDetails}) {
  return (
    <div>
      <div className='w-100'>
        <h2>{resumeDetails?.fullName}</h2>
        <p className='fs-6 lh-1'>Phone:{resumeDetails?.phone}</p>
        <p className='fs-6 lh-1'>Email:{resumeDetails?.email}</p>
        <p className='fs-6 lh-1'>Linkedin:{resumeDetails?.linkedin}</p>
        <p className='fs-6 lh-1'>github:{resumeDetails?.github}</p>
        <p className='fs-6 lh-1'>Location:{resumeDetails?.location}</p>
        <Divider className="bg-dark my-3"/>
        <h4>Professional Summary</h4>
        <p>{resumeDetails?.summary}</p>
        <Divider className="bg-dark my-3"/>
        <h4>Technical Skills</h4>
        {/* duplicate according to skill number */}
      
        {resumeDetails?.skills?.map(skill=>(<span><Button variant="text" className="text-dark btn ">{skill}</Button></span>))}
        <Divider className="bg-dark my-3"/>
        <h4>Education</h4>
        <p  className='fs-6 lh-1'>Bachelor's Degree in {resumeDetails?.degree}</p>
        <p  className='fs-6 lh-1'>University/College Name: {resumeDetails?.college}</p>
        <p  className='fs-6 lh-1'>Year of Graduation: {resumeDetails?.year}</p>
      </div>
    </div>
  )
}

export default Preview
