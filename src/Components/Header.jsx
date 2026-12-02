import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import { Tooltip } from '@mui/material';


function Header() {
  const aboutMessage = "An AI Builder suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly. The main goal of the AI Powered Resume Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can select templates, edit content, preview their resume, and download it in formats such as PDF."
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" className='bg-info'>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img src="https://static.vecteezy.com/system/resources/previews/032/851/483/non_2x/cv-approved-3d-illustration-icon-or-resume-approved-3d-illustration-icon-free-png.png" width="60px" alt="icon" />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link to={'/'} className='text-dark text-decoration-none fw-bolder'>AI-Resume Builder</Link>
            </Typography>
            <Link to={'/all-resumes'} className='text-dark text-decoration-none  ps-2'>ALL RESUMES</Link>
            <Link to={'/downloads'} className='text-dark text-decoration-none ps-4 '>ALL DOWNLOADS</Link>
            <Tooltip title={aboutMessage}>
            <Button  className='text-dark fs-6 ps-4'>About Us</Button>
            </Tooltip>
          </Toolbar>
        </AppBar>
      </Box>

    </div>
  )
}

export default Header
