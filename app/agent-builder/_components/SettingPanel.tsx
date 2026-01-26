// import { WorkflowContext } from '@/app/context/WorkflowContext';

import { useContext } from "react";
import AgentSetting from "../_nodeSetting/AgentSetting";
import { WorkflowContext } from "@/app/context/WorkflowContext";

// import AgentSetting from '../_nodeSetting/AgentSetting';

// function SettingPanel()
// {
//     const {selectedNode,setAddedNodes}=useContext(WorkflowContext);
//     const onUpdateNodeData=(formData:any)=>{
//         const updateNode={
//         ...selectedNode,
//         data:{
//             ...selectedNode.data,
//             label:formData.name,
//             settings:formData
//         }
        
//     }

//     setAddedNodes((prevNode:any)=>{
//         prevNode.map((node:any)=>{
//             node.id===selectedNode.id?updateNode:node
//         })
//     })
// }
//     return selectedNode&&(
//         <div className='p-5 bg-white rounded-2xl w-[350px] shadow'>
//           {selectedNode?.type=='AgentNode' && <AgentSetting selectedNode={selectedNode}
//           updateFormData={(value:any)=>onUpdateNodeData(value)}/>}
//         </div>
 
// )
// }

// export default SettingPanel;


function SettingPanel() {
  const { selectedNode, setAddedNodes } = useContext(WorkflowContext);

  const onUpdateNodeData = (formData: any) => {
    const updatedNode = {
      ...selectedNode,
      data: {
        ...selectedNode.data,
        label: formData.name,
        settings: formData,
      },
    };

    setAddedNodes((prevNodes: any[]) =>
      prevNodes.map((node: any) =>
        node.id === selectedNode.id ? updatedNode : node
      )
    );
  };

  return (
    selectedNode && (
      <div className="p-5 bg-white rounded-2xl w-[350px] shadow">
        {selectedNode.type === 'AgentNode' && (
          <AgentSetting
            selectedNode={selectedNode}
            updateFormData={onUpdateNodeData}
          />
        )}
      </div>
    )
  );
}

export default SettingPanel;