import React from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import MyAgents from './MyAgents';
function AiAgentTab() {
    return (
        <div className='px-10 md:px-32 lg:px-48 mt-14'>
            <Tabs defaultValue="account" className="w-full">
                <TabsList>
                    <TabsTrigger value="myagent">My Agents</TabsTrigger>
                    <TabsTrigger value="template">Templates</TabsTrigger>
                </TabsList>
                <TabsContent value="myagent"><MyAgents/></TabsContent>
                <TabsContent value="template">Templates</TabsContent>
            </Tabs>
        </div>
    )
}

export default AiAgentTab;