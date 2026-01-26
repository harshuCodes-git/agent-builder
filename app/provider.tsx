
"use client"
import React, { useEffect,useState } from 'react';
import {useUser} from '@clerk/nextjs';
import { useMutation } from 'convex/react';
import {api} from '@/convex/_generated/api';
import { UserDetailContext } from './context/UserDetailContext';
import { WorkflowContext } from './context/WorkflowContext';
import { ReactFlowProvider } from '@xyflow/react';
function Provider( {children,
}: Readonly<{
  children: React.ReactNode;
}>) 
{
    const {user}=useUser();
    const createUser=useMutation(api.user.CreateNewUser);
    const [userDetail,setUserDetail]=useState<any>();
    const [selectedNode,setSelectedNode]=useState<any>()
    const [addedNode,setAddedNodes]=useState([{
     id: 'start',
    position: { x: 0, y: 0 },
    data: { label: 'start' },
    type: 'StartNode',
    }])
    const [nodeEdge,setNodeEdges]=useState([])
    useEffect(()=>{
        user&&CreateAndGetUser();

    },[user])
    const CreateAndGetUser=async()=>{
     if(user)
     {
        const result=await createUser({
            name:user.fullName??'',
            email:user.primaryEmailAddress?.emailAddress??''
        })
        console.log(result);
        setUserDetail(result)
        //save to context
      

     }
    }
  return(

    <UserDetailContext.Provider value={{userDetail,setUserDetail}}>
      <ReactFlowProvider>

      <WorkflowContext.Provider value={{addedNode,setAddedNodes,nodeEdge,setNodeEdges,selectedNode,setSelectedNode}}>
        {children}
           {/* <div> {children}
        </div> */}
      </WorkflowContext.Provider>
      </ReactFlowProvider>

 
    </UserDetailContext.Provider>
  )
}
export default Provider;
