import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";


export default function Home() {
  return (
    <div>
       <h2>Subscribe to me</h2>
       <Button>Text</Button>
       <UserButton/>
    </div>
  );
}
