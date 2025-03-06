import useDeleteSession from "../hooks/useDeleteSession";
import { X, Loader2 } from "lucide-react";

const SessionCard = ({ session }) => {
  const { _id, createdAt, userAgent, isCurrent } = session;
  const { deleteSession, isPending } = useDeleteSession(_id);
  return (
    <div className="flex p-3 border border-gray-200 rounded-md">
      <div className="flex-1">
        <p className="font-bold text-sm mb-1">
          {new Date(createdAt).toLocaleString("en-US")}
          {isCurrent && " (current session)"}
        </p>
        <p className="text-gray-500 text-xs">{userAgent}</p>
      </div>
      {!isCurrent && (
        <button
          className="ml-4 self-center text-xl text-red-400 hover:text-red-600 transition-colors"
          title="Delete Session"
          onClick={deleteSession}
          disabled={isPending}
        >
          {isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <X className="h-5 w-5" />
          )}
        </button>
      )}
    </div>
  );
};
export default SessionCard;
