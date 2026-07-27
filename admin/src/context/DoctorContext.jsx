import { useState } from "react";
import { createContext } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'

export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [dToken, setDToken] = useState(
        localStorage.getItem('dToken') ?
            localStorage.getItem('dToken') : ''
    )
    ///////gettt  docroctor appoinement
    const [appointments, setAppointments] = useState([])

    /////dashboard dataget tpn  the backend ans database
    const [dashData, setDashData] = useState(false)

    ////get the profile data
    const [profileData, setProfileData] = useState(false)

    //get the profile data from backend to database
    const getprofileData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/profile',
                { headers: { dToken } })
            if (data.success) {
                setProfileData(data.profileData)
                console.log(data.profileData)
            }
        }
        catch (error) {
            console.log(error)
            toast.error(error.message)

        }
    }

    /////dashboard dataget tpn  the backend ans database
    const getDashData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/dashboard',
                { headers: { dToken } })
            if (data.success) {
                setDashData(data.dashData)
                console.log(data.dashData)

            }
            else {
                toast.error(data.message)
            }

        }
        catch (error) {
            toast.error(error.message)
        }
    }


    ////////////////////get apppointment
    const getAppointment = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/appointments',
                { headers: { dToken } })
            console.log(data);
            if (data.success) {
                setAppointments(data.appointments)
                console.log(data.appointments);
            }
            else {
                toast.error(data.message)
            }

        }
        catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }
    ///complte the apppointment doctors
    const completeAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/doctor/complete-appointments',
                { appointmentId },
                { headers: { dToken } }
            )
            if (data.success) {
                toast.success(data.message)
                getAppointment()
            }
            else {
                toast.error(data.message)
            }

        }
        catch (error) {
            console.log ?? (error)
            toast.error(error.message)
        }
    }
    ///coancel the apppointment doctors
    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/doctor/cancel-appointments',
                { appointmentId },
                { headers: { dToken } }
            )
            if (data.success) {
                toast.success(data.message)
                getAppointment()
            }
            else {
                toast.error(data.message)
            }

        }
        catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }



    const value = {
        dToken,
        setDToken,
        backendUrl,
        appointments,
        setAppointments,
        getAppointment,
        completeAppointment,
        cancelAppointment,
        dashData,
         setDashData,
        getDashData,
         profileData,
         setProfileData,
     getprofileData
    }
    return (
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    )
}

export default DoctorContextProvider