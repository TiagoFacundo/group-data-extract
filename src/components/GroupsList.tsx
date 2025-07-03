
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Users, ChevronDown, ChevronRight, Phone, User } from 'lucide-react';

interface Member {
  name: string;
  phone: string;
}

interface Group {
  id: string;
  name: string;
  memberCount: number;
  members: Member[];
}

interface GroupsListProps {
  groups: Group[];
}

export const GroupsList: React.FC<GroupsListProps> = ({ groups }) => {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  const toggleGroup = (groupId: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <Users className="mr-3 h-6 w-6 text-green-600" />
          Grupos WhatsApp ({groups.length})
        </h2>
        <Badge variant="outline" className="text-gray-600">
          {groups.reduce((acc, group) => acc + group.memberCount, 0)} membros totais
        </Badge>
      </div>

      <div className="space-y-3">
        {groups.map((group) => {
          const isExpanded = expandedGroups.has(group.id);
          
          return (
            <Card key={group.id} className="border-0 shadow-lg bg-white/90 backdrop-blur overflow-hidden">
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <CardHeader 
                    className="cursor-pointer hover:bg-gray-50/80 transition-colors duration-200 pb-4"
                    onClick={() => toggleGroup(group.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-green-100 rounded-full">
                          <Users className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-gray-800">
                            {group.name}
                          </CardTitle>
                          <p className="text-sm text-gray-600 mt-1">
                            {group.memberCount} participantes
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                          {group.memberCount} membros
                        </Badge>
                        {isExpanded ? (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    <div className="border-t border-gray-100 pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                        <User className="mr-2 h-4 w-4" />
                        Participantes:
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {group.members.map((member, index) => (
                          <div 
                            key={index}
                            className="flex items-center space-x-3 p-3 bg-gray-50/80 rounded-lg border border-gray-100 hover:bg-gray-100/80 transition-colors duration-200"
                          >
                            <div className="p-1.5 bg-blue-100 rounded-full">
                              <User className="h-3 w-3 text-blue-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-800 truncate">
                                {member.name}
                              </p>
                              <p className="text-sm text-gray-600 flex items-center">
                                <Phone className="mr-1 h-3 w-3" />
                                {member.phone}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
