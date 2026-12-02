import React, { useRef } from 'react'
import { MdEditSquare } from "react-icons/md"
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import jobRole from '../assets/jobRole.json'
import jobSkills from '../assets/jobSkills.json'
import summaries from '../assets/summaries.json'
import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { FaXmark } from "react-icons/fa6";
import { toast } from "react-toastify"
import { editResumeAPI } from '../services/allAPI';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({ setResumeDetails, resumeDetails }) {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const skillRef=useRef()

  const addSkills=(skill)=>{
    if(skill){
      if(resumeDetails?.skills?.map(item=>item.toLowerCase()).includes(skill.toLowerCase())){
        toast.warning("given skill already exist... Add another one")
      }else{
        setResumeDetails({...resumeDetails,skills:[...resumeDetails?.skills,skill]})
      }
      skillRef.current.value=""
    }else{
      toast.info("Please input a skill")
    }
  }

const removeSkill=(skill)=>{
  setResumeDetails({...resumeDetails,skills:resumeDetails.skills.filter(item=>item!=skill)})
}

const handleUpdateResume = async()=>{
  const { fullName, location, job, email, phone, linkedin, github, degree, year, college, skills, summary } = resumeDetails
  if(fullName&& location&& job&& email&& phone&& linkedin&& github&& degree&& year&& college&& skills&& summary){
    // api call for update
    const respone= await editResumeAPI(resumeDetails.id,resumeDetails)
    if(respone.status==200){
      toast.success("resume updated!")
      setTimeout(()=>{
        handleClose()
      },2000)
    }
  }else{
    toast.info("Please fill form complete")
  }
}

  return (
    <div>
      <button style={{ color: '#714a2f' }} onClick={handleOpen} className='btn'>Edit CV<MdEditSquare
        className='fs-3' /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Box id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Personal Details</h3>
              <div className='p-3 row'>
                <TextField id="standard-basic-fullname" label="FullName" variant="standard" value={resumeDetails.fullName}
                  onChange={e => setResumeDetails({ ...resumeDetails, fullName: e.target.value })} />
                <TextField id="standard-basic-location" label="Location" variant="standard" value={resumeDetails.location}
                  onChange={e => setResumeDetails({ ...resumeDetails, location: e.target.value })} />
                <FormControl variant='standard'>
                  <InputLabel id="demo-simple-select-label">Choose a Job title</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={resumeDetails.job}
                    label="Job"
                    onChange={e => setResumeDetails({ ...resumeDetails, job: e.target.value })}
                  >
                    {jobRole.jobRoles.map(job => (
                      <MenuItem key={job} value={job}>{job}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
              <h3>Contact Details</h3>
              <div className='p-3 row'>
                <TextField id="standard-basic-email" label="Email" variant="standard" value={resumeDetails.email}
                  onChange={e => setResumeDetails({ ...resumeDetails, email: e.target.value })} />
                <TextField id="standard-basic-num" label="Contact Number" variant="standard" value={resumeDetails.phone}
                  onChange={e => setResumeDetails({ ...resumeDetails, phone: e.target.value })} />
                <TextField id="standard-basic-linkedin" label="Linkedin Link" variant="standard" value={resumeDetails.linkedin}
                  onChange={e => setResumeDetails({ ...resumeDetails, linkedin: e.target.value })} />
                <TextField id="standard-basic-github" label="github Link" variant="standard" value={resumeDetails.github}
                  onChange={e => setResumeDetails({ ...resumeDetails, github: e.target.value })} />
              </div>
              <h3>Education Details</h3>
              <div className='p-3 row'>
                <TextField id="standard-basic-degree" label="Bachelor's Degree" variant="standard" value={resumeDetails.degree}
                  onChange={e => setResumeDetails({ ...resumeDetails, degree: e.target.value })} />
                <TextField id="standard-basic-college" label="College/University" variant="standard" value={resumeDetails.college}
                  onChange={e => setResumeDetails({ ...resumeDetails, college: e.target.value })} />
                <TextField id="standard-basic-year" label="Year of Graduation" variant="standard" value={resumeDetails.year}
                  onChange={e => setResumeDetails({ ...resumeDetails, year: e.target.value })} />
              </div>
              <div>
                <h3>Skills</h3>

                <div className='p-3 d-flex'>
                  <input ref={skillRef} type="text" placeholder='Add new Skill' className='form-control' />
                  <Button onClick={()=>addSkills(skillRef.current.value)} style={{ color: '#714a2f' }}>Add</Button>

                </div>
                <h6>Added Skills:</h6>
                <div className='p-3 d-flex justify-content-between flex-wrap'>

                  {/* all skills -duplicate */}

                 { resumeDetails?.skills?.map(skill=>(<Button onClick={()=>removeSkill(skill)} key={skill} variant='contained' sx={{ backgroundColor: '#b19596' }} className='my-1'>{skill} <FaXmark className='ms-2'  /></Button>))
                }
                </div>
              </div>
              {/* summary */}
              <div>
                <h3>Summary</h3>
                <div className='p-3 row'>
                  <TextField
                    id='standard-basic-degree'
                    label="Bachelor's degree"
                    multiline variant="standard" onChange={e => setResumeDetails({
                      ...resumeDetails, summary: e.target.value
                    })}
                    value={resumeDetails.summary || ''}
                  />
                </div>
              </div>
              {/* update resume */}
              <div>
                <Button onClick={handleUpdateResume} className='btn btn-light' style={{color:'#714a2f'}}>Update</Button>
              </div>
            </div>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit
