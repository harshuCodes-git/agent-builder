import { Webhook } from 'lucide-react'
import Raect from 'react'
import { Handle, Position } from '@xyflow/react'

function ApiNode({data}:any)
{
   return(
    <div className='bg-white rounded-2xl p-2 px-3 border'> 
               <div className='flex gap-2 items-center'>
                   <Webhook className='p-2 rounded-lg h-8 w-8 bg-green-100'
                   style={{backgroundColor:data?.bgColor}}/>

                   <div className='flex flex-col'>

                   <h2> Api</h2>
                   <p className="text-xs text-gray-500">API</p>
                   </div>
                    <Handle type='target' position={Position.Left}/>
                    
                    <Handle type='source' position={Position.Right}/>
               </div>
           </div>
    
   )

}

export default ApiNode;