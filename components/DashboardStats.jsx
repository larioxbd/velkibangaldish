import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Shield, Star, TriangleAlert as AlertTriangle } from 'lucide-react';

import { useSystem } from "@/lib/system";

export default function DashboardStats({ agents }) {
    const { n, loading, setLoading } = useSystem();
    const [stats, setStats] = useState(null);

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/agents/stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        // Refresh stats every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);


    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 4 }, (_, i) => (
                    <Card key={i} className="animate-pulse">
                        <CardContent className="p-6">
                            <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }



    const statCards = [
        {
            icon: Users,
            label: 'মোট এজেন্ট',
            value: stats?.totalAgents || 0,
            color: 'bg-purple-500',
            bgColor: 'bg-purple-50 dark:bg-purple-900/20',
            textColor: 'text-purple-600 dark:text-purple-400'
        },
        {
            icon: Shield,
            label: 'সুপার এজেন্ট',
            value: stats?.byType?.['সুপার এজেন্ট'] || 0,
            color: 'bg-blue-500',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
            textColor: 'text-blue-600 dark:text-blue-400'
        },
        {
            icon: Star,
            label: 'মাস্টার এজেন্ট',
            value: stats?.byType?.['মাস্টার এজেন্ট'] || 0,
            color: 'bg-green-500',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
            textColor: 'text-green-600 dark:text-green-400'
        },
        {
            icon: AlertTriangle,
            label: 'মোট অভিযোগ',
            value: stats?.totalComplaints || 0,
            color: 'bg-red-500',
            bgColor: 'bg-red-50 dark:bg-red-900/20',
            textColor: 'text-red-600 dark:text-red-400'
        }

    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
                <div
                    key={index}
                    className={`${stat.bgColor} rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className={`text-sm font-medium ${stat.textColor} mb-1`}>{stat.label}</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{n(stat.value)}</p>
                        </div>
                        <div className={`${stat.color} p-3 rounded-lg shadow-lg`}>
                            <stat.icon className="w-6 h-6 text-white" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
