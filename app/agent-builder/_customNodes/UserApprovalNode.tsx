import React from 'react';
import { Input } from '@/components/ui/input';
import { Position } from '@xyflow/react';
import { Merge, MergeIcon, ThumbsUp } from 'lucide-react';
import { Handle } from '@xyflow/react';
import { Button } from '@/components/ui/button';
const handlestyle={top:110}

function UserApprovalNode({data}:any){
    return(
        <div className='bg-white rounded-2xl p-2 px-3 border'>
            <div className='flex gap-2 items-center'>
              <ThumbsUp className='p-2 rounded-lg h-8 w-8' style={{
                backgroundColor:data?.bgColor
              }}/>
              <h2>If/Else</h2>
            </div>
            <div className='max-w-[140px] flex flex-col gap-2 mt-2'>
                <Button variant={'outline'}>Approve</Button>
                 <Button variant={'outline'}>Reject</Button>
            </div>
          <Handle type='target' position={Position.Left}/>
         <Handle type='source' position={Position.Right} id={'approve'}/>
                   <Handle type='source' position={Position.Right} id={'reject'}
                    style={handlestyle}
                   />

        </div>
    )
}
export default UserApprovalNode;