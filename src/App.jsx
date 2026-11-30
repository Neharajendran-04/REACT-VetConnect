import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Pages/public/Login'
import Register from './Pages/public/Register'
import Dashboard from './Pages/user/Pages/Dashboard'
import MyPets from './Pages/user/Pages/MyPets'
import PetDetails from './Pages/user/Pages/PetDetails'
import BookAppointments from './Pages/user/Pages/BookAppointments'
import MyAppointments from './Pages/user/Pages/MyAppointments'
import MyProfile from './Pages/user/Pages/MyProfile'
import AdminDashboard from './Pages/admin/Pages/AdminDashboard'
import ManageAppointments from './Pages/admin/Pages/ManageAppointments'
import ManageDoctors from './Pages/admin/Pages/ManageDoctors'
import Home from './Pages/public/Home'
import ManageUsers from './Pages/admin/Pages/ManageUsers'
import FindVet from './Pages/user/Pages/FindVet'
import AddPet from './Pages/user/Pages/AddPet'
import ManageMessage from './Pages/admin/Pages/ManageMessage'
import Pnf from './Pages/Pnf'






function App() {

  return (
    <>
      <Routes>
        {/* Public paths */}
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path="/find-vet" element={<FindVet />} />

        {/* User paths */}
        <Route path='/user/dashboard' element={<Dashboard />} />
        <Route path='/user/pets' element={<MyPets />} />
        <Route path='/user/pets/:petId' element={<PetDetails />} />
        <Route path='/user/appointments/book' element={<BookAppointments />} />
        <Route path='/user/appointments/book/:vetId' element={<BookAppointments />}/>
        <Route path='/user/appointments' element={<MyAppointments />} />
        <Route path='/user/profile' element={<MyProfile />} />
        <Route path='/user/find-vet' element={<FindVet  isDashboard={true}/>} />
        <Route path="/user/pets/add-pet" element={<AddPet />} />

        {/* Admin paths */}
        <Route path='/admin/dashboard' element={<AdminDashboard />} />
        <Route path='/admin/appointments' element={<ManageAppointments />} />
        <Route path='/admin/doctors' element={<ManageDoctors />} />
        <Route path='/admin/users' element={<ManageUsers />} />
        <Route path='/admin/messages' element={<ManageMessage />} />

        <Route path='/*' element={<Pnf />} />

      </Routes>
    </>
  )
}

export default App