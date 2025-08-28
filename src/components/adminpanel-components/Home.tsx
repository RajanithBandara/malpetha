'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/carddefault";
import { Users, UserCheck, UserX, Clock, TrendingUp, Calendar } from "lucide-react";

interface DashboardStats {
    totalRegistrations: number;
    approvedCount: number;
    rejectedCount: number;
    pendingCount: number;
    todayRegistrations: number;
    weeklyGrowth: number;
    recentRegistrations: Array<{
        _id: string;
        name: string;
        email: string;
        school: string;
        submittedAt: string;
        review: 'approved' | 'not approved';
    }>;
    monthlyStats: Array<{
        month: string;
        registrations: number;
    }>;
    lastUpdated: string;
}

function HomeDash() {
    const [stats, setStats] = useState<DashboardStats>({
        totalRegistrations: 0,
        approvedCount: 0,
        rejectedCount: 0,
        pendingCount: 0,
        todayRegistrations: 0,
        weeklyGrowth: 0,
        recentRegistrations: [],
        monthlyStats: [],
        lastUpdated: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('/api/home-stats');
            if (!response.ok) {
                throw new Error('Failed to fetch dashboard data');
            }
            const result = await response.json();
            setStats(result.data);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <div className="flex flex-col items-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                    <p className="text-gray-800">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <div className="text-center">
                    <p className="text-gray-900 text-lg mb-4">{error}</p>
                    <button
                        onClick={fetchDashboardData}
                        className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-black mb-2">Admin Dashboard</h1>
                        <p className="text-gray-600">Overview of registration statistics and recent activity</p>
                        <p className="text-xs text-gray-500 mt-1">
                            Last updated: {new Date(stats.lastUpdated).toLocaleString()}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={fetchDashboardData}
                            className="px-4 py-2 border border-black text-black rounded-md hover:bg-gray-100 transition-colors"
                        >
                            Refresh
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card className="hover:shadow-md transition-shadow border border-gray-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-700">Total Registrations</CardTitle>
                            <Users className="h-4 w-4 text-black" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-black">{stats.totalRegistrations}</div>
                            <p className="text-xs text-gray-500 mt-1">All time registrations</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow border border-gray-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-700">Approved</CardTitle>
                            <UserCheck className="h-4 w-4 text-black" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-black">{stats.approvedCount}</div>
                            <p className="text-xs text-gray-500 mt-1">
                                {stats.totalRegistrations > 0 ? Math.round((stats.approvedCount / stats.totalRegistrations) * 100) : 0}% approval rate
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow border border-gray-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-700">Pending Review</CardTitle>
                            <Clock className="h-4 w-4 text-black" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-black">{stats.pendingCount}</div>
                            <p className="text-xs text-gray-500 mt-1">Awaiting approval</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-md transition-shadow border border-gray-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-700">Rejected</CardTitle>
                            <UserX className="h-4 w-4 text-black" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-black">{stats.rejectedCount}</div>
                            <p className="text-xs text-gray-500 mt-1">Applications declined</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Additional Stats and Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <Card className="hover:shadow-md transition-shadow border border-gray-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5 text-black" />
                                Today Activity
                            </CardTitle>
                            <CardDescription>Registrations received today</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-black mb-2">{stats.todayRegistrations}</div>
                            <div className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-gray-700" />
                                <span className="text-sm text-gray-700">
                                    {stats.weeklyGrowth > 0 ? '+' : ''}{stats.weeklyGrowth}% from last week
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default HomeDash;