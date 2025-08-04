import React from 'react'
import AdminTop from '../Components/AdminTop'
import AdminHero from '../Components/AdminHero'
import AdminService from '../Components/AdminService'
import AdminServiceCard from '../Components/AdminServiceCard'
import AdminAbous from '../Components/AdminAbous'
import AdminAboutUsNumber from '../Components/AdminAboutUsNumber'
import AdminAllServices from '../Components/AdminAllServices'
import AdminAllServiceCard from '../Components/AdminAllServiceCard'
import AdminAllProjects from '../Components/AdminAllProjects'
import AdminProjects from '../Components/AdminProjects'
import AdminVideo from '../Components/AdminVideo'

function AdminPage() {
  return (
    <div >
      <AdminTop/>
      <AdminHero/>
      <AdminService/>
<AdminServiceCard/>
<AdminAbous/>
<AdminAboutUsNumber/>
<AdminAllServices/>
<AdminAllServiceCard/>
<AdminAllProjects/>
<AdminProjects/>
<AdminVideo/>
    </div>
  )
}

export default AdminPage
