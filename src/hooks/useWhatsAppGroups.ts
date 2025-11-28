import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface GroupMember {
  name: string;
  phone: string;
}

interface WhatsAppGroup {
  id: string;
  name: string;
  memberCount: number;
  members: GroupMember[];
}

export const useWhatsAppGroups = (connectionId: string | null) => {
  const [groups, setGroups] = useState<WhatsAppGroup[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (connectionId) {
      loadGroups();
    } else {
      setGroups([]);
    }
  }, [connectionId]);

  const loadGroups = async () => {
    if (!connectionId) return;

    try {
      setLoading(true);
      const { data: groupsData, error: groupsError } = await supabase
        .from('whatsapp_groups')
        .select('*')
        .eq('connection_id', connectionId);

      if (groupsError) throw groupsError;

      if (!groupsData || groupsData.length === 0) {
        // Se não há grupos, criar dados de exemplo
        await createMockGroups(connectionId);
        await loadGroups();
        return;
      }

      // Buscar membros para cada grupo
      const groupsWithMembers = await Promise.all(
        groupsData.map(async (group) => {
          const { data: membersData, error: membersError } = await supabase
            .from('group_members')
            .select('*')
            .eq('group_id', group.id);

          if (membersError) throw membersError;

          return {
            id: group.id,
            name: group.name,
            memberCount: group.member_count,
            members: membersData?.map(m => ({
              name: m.name,
              phone: m.phone_number
            })) || []
          };
        })
      );

      setGroups(groupsWithMembers);
    } catch (error) {
      console.error('Error loading groups:', error);
      toast({
        title: "Erro ao carregar grupos",
        description: "Não foi possível carregar os grupos",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const createMockGroups = async (connId: string) => {
    const mockGroups = [
      {
        name: 'Família Silva',
        memberCount: 8,
        members: [
          { name: 'João Silva', phone: '+55 11 99999-1234' },
          { name: 'Maria Silva', phone: '+55 11 99999-5678' },
          { name: 'Pedro Silva', phone: '+55 11 99999-9012' },
          { name: 'Ana Silva', phone: '+55 11 99999-3456' },
          { name: 'Carlos Silva', phone: '+55 11 99999-7890' },
          { name: 'Lucia Silva', phone: '+55 11 99999-2345' },
          { name: 'Roberto Silva', phone: '+55 11 99999-6789' },
          { name: 'Fernanda Silva', phone: '+55 11 99999-0123' }
        ]
      },
      {
        name: 'Trabalho - Equipe Dev',
        memberCount: 12,
        members: [
          { name: 'Alexandre Santos', phone: '+55 11 98888-1111' },
          { name: 'Beatriz Costa', phone: '+55 11 98888-2222' },
          { name: 'Cláudio Lima', phone: '+55 11 98888-3333' },
          { name: 'Daniela Rocha', phone: '+55 11 98888-4444' }
        ]
      }
    ];

    for (const group of mockGroups) {
      const { data: groupData, error: groupError } = await supabase
        .from('whatsapp_groups')
        .insert({
          connection_id: connId,
          name: group.name,
          member_count: group.memberCount,
          whatsapp_group_id: `mock-${Date.now()}-${Math.random()}`
        })
        .select()
        .single();

      if (groupError) throw groupError;

      const membersToInsert = group.members.map(member => ({
        group_id: groupData.id,
        name: member.name,
        phone_number: member.phone
      }));

      const { error: membersError } = await supabase
        .from('group_members')
        .insert(membersToInsert);

      if (membersError) throw membersError;
    }
  };

  return {
    groups,
    loading,
    refreshGroups: loadGroups
  };
};
