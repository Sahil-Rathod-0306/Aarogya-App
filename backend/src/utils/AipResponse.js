
class ApiResponse{
    constructor(statuscode, data, massege ="success"){
        this.statuscode = statuscode
        this.data = data
        this.massege = massege
        this.seccess = statuscode < 400
    }
}

export {ApiResponse}