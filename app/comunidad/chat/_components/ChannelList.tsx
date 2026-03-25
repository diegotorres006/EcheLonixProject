import { Users, TrendingUp, ShieldCheck, Loader2 } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface Channel {
  id: string;
  name: string;
  icon: any;
  type: "group" | "private" | "support";
  color: string;
}

interface ChannelListProps {
  channels: Channel[];
  members: any[];
  loadingMembers: boolean;
  activeChannel: Channel;
  onSelectChannel: Dispatch<SetStateAction<Channel>>;
  user: any;
}

export default function ChannelList({
  channels,
  members,
  loadingMembers,
  activeChannel,
  onSelectChannel,
  user,
}: ChannelListProps) {
  return (
    <div className="w-64 md:w-80 bg-[#0a0f1d] border-r border-slate-800/80 flex flex-col shrink-0 overflow-y-auto hidden sm:flex">
      <div className="p-4 border-b border-slate-800/50">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-3">Canales</h3>
        <div className="space-y-1">
          {channels.map((channel) => (
            <button
              key={channel.id}
              onClick={() => onSelectChannel(channel)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeChannel.id === channel.id
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
              }`}
            >
              <div className={`p-1.5 rounded-lg text-white ${channel.color}`}>
                {channel.icon}
              </div>
              <span className="truncate">{channel.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 flex-1">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-3">
          Miembros ({members.length})
        </h3>
        {loadingMembers ? (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="animate-spin text-cyan-500 w-5 h-5" />
          </div>
        ) : (
          <div className="space-y-1">
            {members.map((member) => (
              <div key={member.id} className="flex items-center gap-3 px-2 py-2 rounded-xl text-sm font-bold text-slate-400">
                <img
                  src={member.photoUrl || "/log.jpg"}
                  alt={member.displayName || "User"}
                  className="w-8 h-8 rounded-full bg-slate-800 object-cover"
                />
                <span className="truncate">{member.displayName || "Trader Echelonix"}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}