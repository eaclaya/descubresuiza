
import { Bot } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

interface AIMessageProps {
  message: string;
  isLoading?: boolean;
}

const AIMessage = ({ message, isLoading = false }: AIMessageProps) => {
  return (
    <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8 bg-red-100">
        <AvatarFallback className="bg-red-100 text-red-600">
          <Bot size={16} />
        </AvatarFallback>
        <AvatarImage src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" />
      </Avatar>
      <div className="rounded-md bg-gray-100 p-3 max-w-[85%]">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : (
          <p className="text-sm whitespace-pre-wrap">{message}</p>
        )}
      </div>
    </div>
  );
};

export default AIMessage;
