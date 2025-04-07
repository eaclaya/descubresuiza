
import { User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface UserMessageProps {
  message: string;
}

const UserMessage = ({ message }: UserMessageProps) => {
  return (
    <div className="flex items-start gap-3 flex-row-reverse">
      <Avatar className="h-8 w-8 bg-red-600">
        <AvatarFallback className="bg-red-600 text-white">
          <User size={16} />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-md bg-red-600 p-3 max-w-[85%]">
        <p className="text-sm text-white whitespace-pre-wrap">{message}</p>
      </div>
    </div>
  );
};

export default UserMessage;
