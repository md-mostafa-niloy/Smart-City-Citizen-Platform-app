import React, { useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import { GetAllReportApi,updateReportsStatusApi } from '../api/Report.api';
import { AdminContextForAuth } from '../context/AdminAuthContex';
import { showAllNewAdminsApi, verifyAdminsApi } from '../api/Admin.api';

const AdminHome = () => {

  const {Admin} = useContext(AdminContextForAuth)

  const [reports, setReports] = useState({
    pending: [],
    progress: [],
    resolved: []
  });
  const [selectedReport, setSelectedReport] = useState(null);
 
  const fetchReports = async () => {
    try {

     const response = await GetAllReportApi()
     setReports({
      ...reports,
      pending:response.data.pending,
      progress:response.data.progress,
      resolved:response.data.resolved
     })
      
    } catch (error) {
      toast.error('Failed to fetch reports');
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);


  const handleStatusUpdate = async (reportId, newStatus) => {
    try {
      const response = await updateReportsStatusApi({ id: reportId, status: newStatus })
      
      fetchReports()
    } catch (error) {
      toast.error('Failed to update report status');
    }
  };



  const [NewAdmin, setNewAdmin] = useState([])

  const showAllNewAdmins = async ()=>{
    try{

      const response = await showAllNewAdminsApi()
      setNewAdmin(response.data)

    }catch(error){
      console.error(error)
    }
  }

  useEffect(() => {
    showAllNewAdmins()
  }, [])
  
const [department, setdepartment] = useState('general')

  const makeAdminVerified = async (id)=>{
    try{
      
       const response = await verifyAdminsApi({id,department})
       showAllNewAdmins()
    }catch(error){
      console.error(error)
    }
  }

  return (
    <div className="flex gap-5 p-5 h-screen">
      <div className="flex-1 flex flex-col gap-5 overflow-y-auto">
        {/* Pending Reports Section */}
        <div className="bg-gray-100 rounded-lg p-4 shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Pending Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports?.pending?.map(report => (
              <div 
                key={report._id} 
                className="bg-white p-4 rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedReport(report)}
              >
                <h3 className="text-lg font-medium text-gray-900 mb-2">{report.title}</h3>
                <p className="text-gray-600 mb-3">{report.description}</p>
                {['superadmin','verified'].includes(Admin.role) &&
                <button 
                className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusUpdate(report._id, 'progress');
                }}
                >
                  Accept
                </button>
                }
              </div>
            ))}
          </div>
        </div>

        {/* In Progress Section */}
        <div className="bg-gray-100 rounded-lg p-4 shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">In Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports?.progress?.map(report => (
              <div 
                key={report._id} 
                className="bg-white p-4 rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedReport(report)}
              >
                <h3 className="text-lg font-medium text-gray-900 mb-2">{report.title}</h3>
                <p className="text-gray-600 mb-3">{report.description}</p>
                {['superadmin','verified'].includes(Admin.role) &&
                <button 
                  className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStatusUpdate(report._id, 'resolved');
                  }}
                >
                  Complete
                </button>
}
              </div>
            ))}
          </div>
        </div>

        {/* Resolved Reports Section */}
        <div className="bg-gray-100 rounded-lg p-4 shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Resolved Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports?.resolved?.map(report => (
              <div 
                key={report._id} 
                className="bg-white p-4 rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedReport(report)}
              >
                <h3 className="text-lg font-medium text-gray-900 mb-2">{report.title}</h3>
                <p className="text-gray-600 mb-2">{report.description}</p>
                <p className="text-green-500 font-medium">
                  Resolved: {new Date(report.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      {Admin.role === 'superadmin' &&
      <div className="w-96 bg-gray-100 rounded-lg p-4 shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">new admins requests</h2>
        <ul className='bg-gray-300 w-[100%] h-[95%] rounded-lg flex flex-col  items-center'>
        {NewAdmin.map((data)=>(
          <li className=' mt-4  w-[90%] bg-white rounded-md overflow-hidden   grid grid-cols-1 lg:grid-cols-2'>
            <div className=' flex '>

            <img src="defaultuser.webp" className='object-cover h-10 rounded-full' />
            <div className='w-[55%]'>
              <h4 className='font-semibold text-md h-fit'>{data.name}</h4>
              <p className='text-sm font-medium'>{data.email}</p>
            </div>
            </div>
            
            <div className='flex flex-col'>

            <button
            onClick={()=>{
              makeAdminVerified(data._id)
            }}
            className='bg-blue-500 hover:bg-blue-600 py-2 px-4 rounded-md text-white h-10 '>Verify</button>
            <div className=''>
              <label className='text-sm'>department</label>
            <select  onChange={(e)=>(
              setdepartment(e.target.value)
              
            )} >
              <option value="general">general</option>
              <option value="transport">transport</option>
              <option value="health">health</option>
              <option value="sanitation">sanitation</option>
              <option value="electricity">electricity</option>
            </select>
            </div>
            </div>
          </li>
          ))}

        </ul>
    
      </div>
      }
    </div>
  );
};

export default AdminHome;
