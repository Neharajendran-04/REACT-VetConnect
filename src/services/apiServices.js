import axiosService from "../api/axiosService";

// register a new user
export const registerApi = async(user) => {
  return await axiosService('POST', '/users',user)
}

// check whether the email already exist
export const checkEmailApi = async (email) => {
  return await axiosService('GET', `/users?email=${email}`);
};

// check email and password match
export const loginApi = async(loginData) => {
  return await axiosService('GET', `/users?email=${loginData.email}&password=${loginData.password}`)
}


// save pet details
export const savePetApi = async(petData) => {
  return await axiosService('POST', '/pets', petData)
}

// get pet details
export const getPetsApi = async(userId) => {
  return await axiosService('GET', `/pets?userId=${userId}`)
}

// get vet details
export const getVetsApi = async() => {
  return await axiosService('GET', '/vets')
}

// get a single pet details
export const getPetApi = async(petId) => {
  return await axiosService('GET', `/pets/${petId}`)
}

// save appointment details
export const saveAppointmentApi  = async(appointmentData) => {
  return await axiosService('POST', '/appointments', appointmentData)
}

// get appointment details
export const getAppointmentApi = async() => {
  return await axiosService('GET', '/appointments')
}

// edit appointment details
export const editAppointmentApi = async(appointmentId,editData) => {
  return await axiosService('PATCH', `/appointments/${appointmentId}`, editData)
}


// get appointment details
export const cancelAppointmentApi = async(appointmentId,cancelData) => {
  return await axiosService('PATCH', `/appointments/${appointmentId}`, cancelData)
}

// Edit user api
export const editUserApi = async (userId, editData) => {
  return await axiosService("PATCH", `/users/${userId}`, editData);
};

// change password
export const changePasswordApi = async (userId, passwordData) => {
  return await axiosService(
    "PATCH",
    `/users/${userId}`,
    passwordData
  );
};

// get user api
export const getUsersApi = async () => {
  return await axiosService("GET", '/users/?role=user');
};

// get all pets api
export const getAllPetsApi = async () => {
  return await axiosService('GET', '/pets')
}
// delete user api
export const deleteUserApi = async (userId) => {
  return await axiosService('DELETE', `/users/${userId}`)
}

// get appointments api by userid
export const getAppointmentsApiByUserId = async (userId) => {
  return await axiosService('GET', `/appointments?userId=${userId}`);
};

// edit pet details
export const editPetApi = async (petId, editData) => {
  return await axiosService("PATCH", `/pets/${petId}`, editData);
};

// save message api
export const saveMessageApi = async (messageData) => {
  return await axiosService("POST", "/messages", messageData);
};

// get message api
export const getMessagesApi = async () => {
  return await axiosService("GET", "/messages");
};
