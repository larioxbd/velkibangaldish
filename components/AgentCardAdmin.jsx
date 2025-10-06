import { Phone, User, TriangleAlert as AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const getTypeColor = (type) => {
  switch (type) {
    case 'সাব এডমিন': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-purple-200';
    case 'সুপার এজেন্ট': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-blue-200';
    case 'মাস্টার এজেন্ট': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-green-200';
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  }
};

export default function AgentCardAdmin({ agent, onClick }) {
  

  return (
    <Card
      className="hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:-translate-y-1"
      onClick={() => onClick?.(agent)}
    >
      <CardContent className="p-4">
        <div className="space-y-3">

          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {agent.name}
              </h3>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-mono">
                আই.ডি: {agent.agent_id}
              </p>
            </div>
            <Badge className={getTypeColor(agent.agent_type)}>
              {agent.agent_type}
            </Badge>
          </div>


          <div className="grid grid-cols-2 gap-4 text-sm">
            {agent.phone && (
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300">{agent.phone}</span>
              </div>
            )}

            {agent.parent_agent_id && (
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300 text-xs">
                  প্যারেন্ট: {agent.parent_agent_id}
                </span>
              </div>
            )}

            {agent.complain_count > 0 && (
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                <span className="text-orange-600 dark:text-orange-400">
                  {agent.complain_count} অভিযোগ
                </span>
              </div>
            )}
          </div>


          <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              যোগদান: {new Date(agent.created_at).toLocaleDateString('bn-BD')}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}