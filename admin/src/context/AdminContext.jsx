import { createContext, useState } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'

export const AdminContext = createContext()

const AdminContextProvider = (props) => {
    const [aToken, setAToken] = useState(
        localStorage.getItem('aToken') ?
            localStorage.getItem('aToken') : ''
    )
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [doctors, setDoctors] = useState([])


    ///get all appoiment doctor in database
    const [appointments, setAppointments] = useState([])

    ////dashboard from from backend and database
    const [dashData, setDashData] = useState(false)


    ///doctor list
    const getAllDoctors = async () => {
        try {
            const { data } = await axios.post(backendUrl + '/api/admin/all-doctors',
                {}, { headers: { aToken } })
            if (data.success) {
                setDoctors(data.doctors)
                // console.log(data.doctors)
            }
            else {
                toast.error(data.message)
            }


        }
        catch (error) {
            toast.error(error.message)
        }
    }

    const changeAvailablity = async (docId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/admin/change-availablity',
                { docId },
                { headers: { aToken } })
            if (data.success) {
                toast.success(data.message)
                getAllDoctors()
            }
            else {
                toast.error(data.message)
            }
        }
        catch (error) {
            toast.error(error.message)
        }
    }
    /////get all appointement data from databse
    const getAllAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/admin/appointments',
                { headers: { aToken } }
            )
            if (data.success) {
                setAppointments(data.appointments)
                // console.log(data.appointments)

            }
            else {
                toast.error(data.message)
            }

        }
        catch (error) {
            toast.error(error.message)
        }
    }
    ////APi from datyaabase cancell appointemne
    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/admin/cancel-appointment',
                { appointmentId },
                { headers: { aToken } }
            )
            if (data.success) {
                toast.success(data.message)
                getAllAppointments()
            }
            else {
                toast.error(data.message)
            }
        }
        catch (error) {
            toast.error(error.message)
        }
    }

    /////dashboard data from database
    const getDashData = async () => {
        try {
            const { data } = await axios.get(backendUrl +'/api/admin/dashboard',
                { headers: { aToken } }
            )
            if (data.success) {
                setDashData(data.dashData)
                console.log(data.dashData)
            }
            else {
                toast.error(data.message)
            }
        }

        catch {
            toast.error(error.message)
        }
    }

    const value = {
        aToken,
        setAToken,
        backendUrl,
        doctors,
        getAllDoctors,
        changeAvailablity,
        appointments,
        setAppointments,
        getAllAppointments,
        cancelAppointment,
        dashData,
        getDashData

    }
    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider